import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { Resend } from "resend";
import { getSubscriberEmailHTML, getOwnerNotificationHTML } from "./resend-service";

export async function registerRoutes(app: Express): Promise<Server> {
  // Newsletter signup endpoint - handles email subscriptions
  app.post("/api/newsletter-signup", async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email || !email.includes('@')) {
        return res.status(400).json({ error: "Please provide a valid email address" });
      }

      // Validate API key exists (checking both variable names for compatibility)
      const apiKey = process.env.RESEND_API_KEY || process.env.NSPC_Newsletter;
      if (!apiKey) {
        console.error('❌ Newsletter API key not configured');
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
    } catch (error: any) {
      console.error('Newsletter signup error:', error);
      console.error('Error details:', {
        message: error.message,
        name: error.name,
        statusCode: error.statusCode,
        response: error.response
      });
      res.status(500).json({ 
        error: "Failed to subscribe. Please try again later.",
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
