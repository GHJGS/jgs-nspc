/**
 * Setup Script: Create Resend Audience for NSPC Newsletter
 * 
 * This script creates a new audience in Resend for newsletter subscribers.
 * Run this once to get your RESEND_AUDIENCE_ID.
 * 
 * Usage: npm run setup:audience
 */

import { Resend } from 'resend';

async function setupAudience() {
  const apiKey = process.env.RESEND_API_KEY;
  
  if (!apiKey) {
    console.error('❌ ERROR: RESEND_API_KEY not found in environment variables');
    console.log('\nPlease create a .env file with your Resend API key:');
    console.log('RESEND_API_KEY=your_key_here\n');
    process.exit(1);
  }

  const resend = new Resend(apiKey);

  try {
    console.log('🚀 Creating NSPC Newsletter Audience...\n');

    const { data, error } = await resend.audiences.create({
      name: 'NSPC Newsletter Subscribers',
    });

    if (error) {
      console.error('❌ Error creating audience:', error);
      process.exit(1);
    }

    console.log('✅ Audience created successfully!\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📋 Audience Details:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`   Name: ${data.name}`);
    console.log(`   ID: ${data.id}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    console.log('📝 Next Steps:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('1. Add the following line to your .env file:\n');
    console.log(`   RESEND_AUDIENCE_ID=${data.id}\n`);
    console.log('2. Restart your development server');
    console.log('3. Test the newsletter subscription!\n');
    console.log('As and if the Lord will ✨\n');

  } catch (error) {
    console.error('❌ Unexpected error:', error);
    process.exit(1);
  }
}

setupAudience();

