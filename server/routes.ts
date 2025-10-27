import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { Resend } from "resend";
import { getSubscriberEmailHTML, getOwnerNotificationHTML } from "./resend-service";

export async function registerRoutes(app: Express): Promise<Server> {
  // Newsletter signup endpoint
  app.post("/api/newsletter-signup", async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email || !email.includes('@')) {
        return res.status(400).json({ error: "Please provide a valid email address" });
      }

      // Validate RESEND_API_KEY exists
      const apiKey = process.env.RESEND_API_KEY;
      if (!apiKey) {
        console.error('❌ RESEND_API_KEY not configured');
        return res.status(500).json({ 
          error: "Newsletter service not configured. Please contact the administrator." 
        });
      }

      // Create Resend client directly
      const resend = new Resend(apiKey);
      
      // Format subscription time
      const subscriptionTime = new Date().toLocaleString('en-AU', {
        timeZone: 'Australia/Sydney',
        dateStyle: 'full',
        timeStyle: 'short'
      });

      // Get the welcome email HTML
      const welcomeEmailHTML = getSubscriberEmailHTML(email);

      // Send welcome email to subscriber
      const subscriberEmailResult = await resend.emails.send({
        from: 'North Shore Pickleball Club <noreply@northshorepickleballclub.org>',
        to: email,
        subject: 'Welcome to North Shore Pickleball Club Newsletter',
        html: welcomeEmailHTML,
      });

      // Add subscriber to Resend Audience (for broadcast capability)
      try {
        await resend.contacts.create({
          email: email,
          audienceId: process.env.RESEND_AUDIENCE_ID || 'default'
        });
        console.log('Added to Resend audience:', email);
      } catch (audienceError: any) {
        // Don't fail the whole operation if audience add fails
        console.warn('Could not add to audience (may already exist):', audienceError.message);
      }

      // Send notification to owner
      const ownerEmailResult = await resend.emails.send({
        from: 'NSPC Newsletter <newsletter@northshorepickleballclub.org>',
        to: 'info@northshorepickleballclub.org',
        subject: `New Newsletter Subscriber: ${email}`,
        html: getOwnerNotificationHTML(email, subscriptionTime, welcomeEmailHTML),
      });

      console.log('Newsletter signup successful:', { 
        subscriber: email, 
        subscriberEmailId: subscriberEmailResult.data?.id,
        ownerEmailId: ownerEmailResult.data?.id 
      });

      res.json({ 
        success: true, 
        message: "Successfully subscribed to newsletter!" 
      });
    } catch (error) {
      console.error('Newsletter signup error:', error);
      res.status(500).json({ 
        error: "Failed to subscribe. Please try again later." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
