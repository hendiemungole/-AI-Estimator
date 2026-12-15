// src/routes/estimates.ts
import { Router, Request, Response } from 'express';
import { pool } from '../db';
import { config } from '../config';
import axios from 'axios';
import { SendGridService } from '../services/email';
import { TwilioService } from '../services/sms';
import { AuthRequest } from '../middleware/auth';

const router = Router();

// Helper to get userId from auth request
const getUserId = (req: AuthRequest): number => {
  if (!req.user?.id) throw new Error('User ID missing');
  return req.user.id;
};

// POST /estimates - create a new draft estimate
router.post('/', async (req: AuthRequest, res: Response) => {
  const userId = getUserId(req);
  const { customer_name, customer_email, customer_phone, job_description, photos_urls } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO estimates (user_id, customer_name, customer_email, customer_phone, job_description, photos_urls, status)
       VALUES ($1, $2, $3, $4, $5, $6, 'draft') RETURNING *`,
      [userId, customer_name, customer_email, customer_phone, job_description, photos_urls]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create estimate' });
  }
});

// POST /estimates/:id/generate - call OpenAI & image service
router.post('/:id/generate', async (req: AuthRequest, res: Response) => {
  const userId = getUserId(req);
  const { id } = req.params;
  try {
    const estRes = await pool.query('SELECT * FROM estimates WHERE id=$1 AND user_id=$2', [id, userId]);
    const estimate = estRes.rows[0];
    if (!estimate) return res.status(404).json({ error: 'Estimate not found' });

    // Build prompt for OpenAI
    const prompt = `Generate a professional written estimate for the following job description:\n${estimate.job_description}`;
    const openAiResp = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7
      },
      { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } }
    );
    const estimateText = openAiResp.data.choices[0].message.content;

    // Placeholder for image generation (DALL·E or Stability AI)
    const imageResp = await axios.post(
      'https://api.openai.com/v1/images/generations',
      {
        prompt: `Render a before/after realistic view of ${estimate.job_description}`,
        n: 1,
        size: '1024x1024'
      },
      { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } }
    );
    const imageUrl = imageResp.data.data[0].url;

    // Update estimate record
    await pool.query(
      `UPDATE estimates SET estimate_text=$1, before_after_image=$2, status='draft' WHERE id=$3`,
      [estimateText, imageUrl, id]
    );
    res.json({ estimate_text: estimateText, before_after_image: imageUrl });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate estimate' });
  }
});

// POST /estimates/:id/send - email + SMS delivery
router.post('/:id/send', async (req: AuthRequest, res: Response) => {
  const userId = getUserId(req);
  const { id } = req.params;
  try {
    const estRes = await pool.query('SELECT * FROM estimates WHERE id=$1 AND user_id=$2', [id, userId]);
    const estimate = estRes.rows[0];
    if (!estimate) return res.status(404).json({ error: 'Estimate not found' });

    // Send email via SendGrid
    const emailService = new SendGridService();
    await emailService.sendEstimate({
      to: estimate.customer_email,
      subject: 'Your Project Estimate',
      html: `<p>${estimate.estimate_text}</p><img src="${estimate.before_after_image}" alt="Visualization"/>`
    });

    // Send SMS via Twilio (contains a short link placeholder)
    const smsService = new TwilioService();
    const smsBody = `Your estimate is ready. Check your email for details.`;
    await smsService.sendMessage({ to: estimate.customer_phone, body: smsBody });

    await pool.query(`UPDATE estimates SET status='sent', sent_at=NOW() WHERE id=$1`, [id]);
    res.json({ message: 'Estimate delivered' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to send estimate' });
  }
});

// GET /estimates - list user's estimates
router.get('/', async (req: AuthRequest, res: Response) => {
  const userId = getUserId(req);
  try {
    const result = await pool.query('SELECT * FROM estimates WHERE user_id=$1 ORDER BY created_at DESC', [userId]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch estimates' });
  }
});

export default router;
