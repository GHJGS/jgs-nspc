import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { Resend } from "resend";
import { getSubscriberEmailHTML, getOwnerNotificationHTML } from "./resend-service";

export async function registerRoutes(app: Express): Promise<Server> {
  // Test endpoint to check environment variables
  app.get("/api/test-env", async (req, res) => {
    const apiKey = process.env.RESEND_API_KEY || process.env.NSPC_Newsletter;
    res.json({
      hasRESEND_API_KEY: !!process.env.RESEND_API_KEY,
      hasNSPC_Newsletter: !!process.env.NSPC_Newsletter,
      apiKeyFound: !!apiKey,
      apiKeyLength: apiKey?.length || 0,
      apiKeyPrefix: apiKey?.substring(0, 10) + '...',
      nodeEnv: process.env.NODE_ENV,
      allResendVars: Object.keys(process.env).filter(k => k.toUpperCase().includes('RESEND') || k.includes('NSPC'))
    });
  });

  // Newsletter signup endpoint - handles email subscriptions
  app.post("/api/newsletter-signup", async (req, res) => {
    try {
      const { email } = req.body;
      
      console.log('🔍 Newsletter signup attempt:', { email, timestamp: new Date().toISOString() });
      
      if (!email || !email.includes('@')) {
        console.log('❌ Invalid email format');
        return res.status(400).json({ error: "Please provide a valid email address" });
      }

      // Check ALL possible environment variable names
      const apiKey = process.env.RESEND_API_KEY || process.env.NSPC_Newsletter;
      
      console.log('🔑 API Key check:', {
        hasRESEND_API_KEY: !!process.env.RESEND_API_KEY,
        hasNSPC_Newsletter: !!process.env.NSPC_Newsletter,
        apiKeyFound: !!apiKey,
        apiKeyLength: apiKey?.length || 0,
        apiKeyPrefix: apiKey?.substring(0, 8) || 'none'
      });
      
      if (!apiKey) {
        console.error('❌ Newsletter API key not configured in environment');
        console.error('Available env vars:', Object.keys(process.env).filter(k => k.includes('RESEND') || k.includes('NSPC')));
        return res.status(500).json({ 
          error: "Newsletter service not configured. Please contact the administrator." 
        });
      }

      console.log('✅ Creating Resend client...');
      // Create Resend client directly
      const resend = new Resend(apiKey);
      
      // Format subscription time
      const subscriptionTime = new Date().toLocaleString('en-AU', {
        timeZone: 'Australia/Sydney',
        dateStyle: 'full',
        timeStyle: 'short'
      });

      // Get the welcome email HTML
      console.log('📧 Preparing welcome email...');
      const welcomeEmailHTML = getSubscriberEmailHTML(email);

      // Send welcome email to subscriber
      console.log('📤 Sending welcome email to subscriber:', email);
      const subscriberEmailResult = await resend.emails.send({
        from: 'North Shore Pickleball Club <noreply@mail.northshorepickleballclub.org>',
        to: email,
        subject: 'Welcome to North Shore Pickleball Club Newsletter',
        html: welcomeEmailHTML,
      });
      
      console.log('✅ Subscriber email result:', {
        success: !!subscriberEmailResult.data,
        id: subscriberEmailResult.data?.id,
        error: subscriberEmailResult.error
      });

      // Check for Resend API errors in response
      if (subscriberEmailResult.error) {
        console.error('❌ Resend API Error (subscriber):', subscriberEmailResult.error);
        throw new Error(`Resend API error: ${JSON.stringify(subscriberEmailResult.error)}`);
      }

      // Send notification to owner
      console.log('📤 Sending owner notification...');
      const ownerEmailResult = await resend.emails.send({
        from: 'NSPC Newsletter <nspcnewsletter@mail.northshorepickleballclub.org>',
        to: 'info@mail.northshorepickleballclub.org',
        subject: `New Newsletter Subscriber: ${email}`,
        html: getOwnerNotificationHTML(email, subscriptionTime, welcomeEmailHTML),
      });
      
      console.log('✅ Owner email result:', {
        success: !!ownerEmailResult.data,
        id: ownerEmailResult.data?.id,
        error: ownerEmailResult.error
      });

      // Check for Resend API errors in response
      if (ownerEmailResult.error) {
        console.error('❌ Resend API Error (owner):', ownerEmailResult.error);
        // Don't throw - subscriber email already sent, just log
        console.warn('⚠️ Owner notification failed but subscriber email succeeded');
      }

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
      console.error('❌❌❌ Newsletter signup error:', error);
      console.error('❌ Error type:', error.constructor.name);
      console.error('❌ Error message:', error.message);
      console.error('❌ Error stack:', error.stack);
      console.error('❌ Full error details:', {
        message: error.message,
        name: error.name,
        statusCode: error.statusCode,
        status: error.status,
        response: error.response,
        data: error.data,
        cause: error.cause
      });
      
      // If it's a Resend API error, log more details
      if (error.response) {
        console.error('❌ Resend API Response:', error.response);
      }
      
      res.status(500).json({ 
        error: "Failed to subscribe. Please try again later.",
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
