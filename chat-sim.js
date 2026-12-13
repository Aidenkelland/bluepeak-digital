/* ==========================================================================
   BluePeak WhatsApp chat simulator
   Scripted conversations for the demo businesses. No live AI and no data is
   sent anywhere, so it always works in front of a client.
   Usage: <div class="chat-sim" data-chat="fade-republic"></div>
   ========================================================================== */
(function () {
  'use strict';

  var CHATS = {
    'fade-republic': {
      name: 'Fade Republic', initials: 'FR', status: 'Demo business · replies instantly',
      scenes: {
        start: { msgs: [
          { who: 'day', text: 'Today' },
          { who: 'me', text: 'Hi, can I get a fade on Saturday?', t: '21:42' },
          { who: 'biz', text: 'Hey! 👋 Thanks for messaging Fade Republic. A skin fade is R150 and takes about 40 minutes.\n\nSaturday has these slots open:', t: '21:42' },
          { who: 'biz', text: '1) 09:00 with Sipho\n2) 11:30 with Thabo\n3) 14:00 with Sipho', t: '21:42' }
        ], choices: [{ label: '11:30 with Thabo', go: 'booked' }, { label: 'Fade and beard instead?', go: 'beard' }, { label: 'Where are you?', go: 'where' }] },
        beard: { msgs: [
          { who: 'biz', text: 'Sure. Fade and beard is R200 and takes about an hour. Thabo has 11:30 open on Saturday. Want it?', t: '21:43' }
        ], choices: [{ label: 'Yes please', go: 'booked' }, { label: 'Where are you?', go: 'where' }] },
        where: { msgs: [
          { who: 'biz', text: 'We are on Florida Road, Durban, with parking at the back. Open Tue to Sat 08:00 to 18:00, Sun 09:00 to 14:00.\n\nShall I book Saturday 11:30 with Thabo?', t: '21:43' }
        ], choices: [{ label: 'Yes, book it', go: 'booked' }] },
        booked: { msgs: [
          { who: 'biz', text: '✅ Booked: Saturday 11:30 with Thabo.\nWhat name should I put it under?', t: '21:43' },
          { who: 'me', text: 'Lebo', t: '21:44' },
          { who: 'biz', text: 'Thanks Lebo, you are in! Reply CHANGE any time to move your booking.', t: '21:44' },
          { who: 'note', text: 'Automation: booking added to the shop calendar. Thabo gets a notification.' },
          { who: 'day', text: 'Friday' },
          { who: 'note', text: 'Automation: reminder sent the day before.' },
          { who: 'biz', text: 'Hi Lebo, a reminder of your cut tomorrow (Saturday) at 11:30 with Thabo. See you then! Reply CHANGE if you need to move it.', t: '18:00' }
        ], choices: [{ label: '👍 See you then', go: 'end' }, { label: 'CHANGE', go: 'change' }] },
        change: { msgs: [
          { who: 'biz', text: 'No problem. Saturday also has 14:00 with Sipho, or Sunday 10:00 with Thabo. Which works?', t: '18:02' }
        ], choices: [{ label: 'Sunday 10:00', go: 'moved' }] },
        moved: { msgs: [
          { who: 'biz', text: '✅ Moved to Sunday 10:00 with Thabo. Your Saturday slot is free for someone else.', t: '18:02' },
          { who: 'note', text: 'Automation: the freed-up Saturday slot can be offered to the waiting list.' }
        ], choices: [] },
        end: { msgs: [{ who: 'biz', text: 'Lekker, see you Saturday ✂️', t: '18:01' }], choices: [] }
      }
    },

    'glow-studio': {
      name: 'Glow Studio', initials: 'GS', status: 'Demo business · replies instantly',
      scenes: {
        start: { msgs: [
          { who: 'day', text: 'Today' },
          { who: 'me', text: 'Hi! Do you have space for a gel overlay this week?', t: '20:15' },
          { who: 'biz', text: 'Hi there 💅 Welcome to Glow Studio. A gel overlay is R280 and takes about an hour.\n\nNaledi has these slots:\n• Thu 10:00\n• Thu 15:30\n• Sat 09:00', t: '20:15' }
        ], choices: [{ label: 'Thu 15:30', go: 'booked' }, { label: 'Sat 09:00', go: 'booked' }, { label: 'Can I do nail art too?', go: 'art' }] },
        art: { msgs: [
          { who: 'biz', text: 'Yes! Simple nail art is R10 to R20 a nail, depending on the design. You can send Naledi a picture at your appointment. Which slot would you like?', t: '20:16' }
        ], choices: [{ label: 'Thu 15:30', go: 'booked' }, { label: 'Sat 09:00', go: 'booked' }] },
        booked: { msgs: [
          { who: 'biz', text: '✅ You are booked with Naledi. We will send you a reminder the day before.', t: '20:16' },
          { who: 'note', text: 'Automation: booking added to the salon diary.' },
          { who: 'day', text: 'Day before' },
          { who: 'biz', text: 'Hi! Just a reminder of your gel overlay tomorrow with Naledi. Reply 1 to confirm or 2 to reschedule.', t: '17:00' }
        ], choices: [{ label: '1', go: 'confirmed' }, { label: '2', go: 'resched' }] },
        resched: { msgs: [
          { who: 'biz', text: 'No stress. Naledi also has Friday 11:00 or Saturday 13:00. Which suits you?', t: '17:02' }
        ], choices: [{ label: 'Friday 11:00', go: 'confirmed' }] },
        confirmed: { msgs: [
          { who: 'biz', text: 'Perfect, see you then 💕', t: '17:02' },
          { who: 'day', text: '5 weeks later' },
          { who: 'note', text: 'Automation: rebooking nudge when a refill is usually due.' },
          { who: 'biz', text: 'Hi! It has been about 5 weeks since your gels. Time for a refill? Naledi has Thursday 14:00 or Saturday 10:30 open.', t: '09:30' }
        ], choices: [{ label: 'Saturday 10:30 please', go: 'rebooked' }, { label: 'Not now, thanks', go: 'later' }] },
        rebooked: { msgs: [{ who: 'biz', text: '✅ Booked for Saturday 10:30 with Naledi. See you soon!', t: '09:31' }], choices: [] },
        later: { msgs: [{ who: 'biz', text: 'No problem! Message us whenever you are ready.', t: '09:31' }], choices: [] }
      }
    },

    'flowfix-plumbing': {
      name: 'FlowFix Plumbing', initials: 'FF', status: 'Demo business · replies instantly',
      scenes: {
        start: { msgs: [
          { who: 'day', text: 'Today' },
          { who: 'note', text: 'You called FlowFix at 14:07. Nobody could answer (they were on a job).' },
          { who: 'note', text: 'Automation: missed-call text-back sent within seconds.' },
          { who: 'biz', text: 'Hi, sorry we missed your call! This is FlowFix Plumbing. We are on a job right now. What is the problem?', t: '14:07' }
        ], choices: [{ label: 'My geyser burst 😬', go: 'geyser' }, { label: 'Blocked drain', go: 'drain' }, { label: 'I need a quote', go: 'quote' }] },
        geyser: { msgs: [
          { who: 'biz', text: 'That is an emergency, we will prioritise you. First, turn off the water at the main stopcock and switch off the geyser at the DB board.\n\nCan you send a photo of the geyser and your address?', t: '14:08' }
        ], choices: [{ label: '📷 Send photo', go: 'photoUrgent', silent: true }] },
        drain: { msgs: [
          { who: 'biz', text: 'Got it. Is it the kitchen sink, bathroom or an outside drain? A photo helps us bring the right equipment.', t: '14:08' }
        ], choices: [{ label: '📷 Send photo', go: 'photo', silent: true }] },
        quote: { msgs: [
          { who: 'biz', text: 'Happy to help. What is the job, and can you send a photo? We give a written quote before any work starts.', t: '14:08' }
        ], choices: [{ label: '📷 Send photo', go: 'photo', silent: true }] },
        photoUrgent: { msgs: [
          { who: 'img', text: 'Photo of the burst geyser' },
          { who: 'me', text: '14 Example Road, Kloof', t: '14:09' },
          { who: 'biz', text: 'Thanks! A plumber will call you back within 30 minutes. Emergency call-outs start from R650, and we confirm the price before starting.', t: '14:09' },
          { who: 'note', text: 'Automation: the owner gets an alert with the photo, address and urgency, marked "Emergency: call first".' }
        ], choices: [{ label: 'Thank you!', go: 'end' }] },
        photo: { msgs: [
          { who: 'img', text: 'Photo of the problem' },
          { who: 'me', text: '14 Example Road, Kloof', t: '14:09' },
          { who: 'biz', text: 'Thanks! We will send you a written quote today, and you can choose a time that suits you.', t: '14:09' },
          { who: 'note', text: 'Automation: the owner gets the photo, address and job type in one message, ready to quote.' }
        ], choices: [{ label: 'Thank you!', go: 'end' }] },
        end: { msgs: [{ who: 'biz', text: 'Pleasure! Speak soon. 🔧', t: '14:10' }], choices: [] }
      }
    },

    'iron-house-gym': {
      name: 'Iron House Gym', initials: 'IH', status: 'Demo business · replies instantly',
      scenes: {
        start: { msgs: [
          { who: 'day', text: 'Today' },
          { who: 'me', text: 'Hey, do you do a free trial?', t: '22:10' },
          { who: 'biz', text: 'We do! 💪 Your first class at Iron House is free. Which one would you like to try?', t: '22:10' }
        ], choices: [{ label: 'Strength 101 (Wed 18:00)', go: 'signed' }, { label: 'Boxing (Thu 18:30)', go: 'signed' }, { label: 'How much is membership?', go: 'price' }] },
        price: { msgs: [
          { who: 'biz', text: 'Unlimited classes are R649 a month, off-peak is R399, and there is no joining fee this month. Try a free class first?', t: '22:11' }
        ], choices: [{ label: 'Strength 101 (Wed 18:00)', go: 'signed' }, { label: 'Boxing (Thu 18:30)', go: 'signed' }] },
        signed: { msgs: [
          { who: 'biz', text: '✅ You are booked for your free trial! Bring water and a towel, and get there 10 minutes early so the coach can show you around.', t: '22:11' },
          { who: 'note', text: 'Automation: trial added to the class list. The coach sees "first visit".' },
          { who: 'day', text: 'After your first class' },
          { who: 'note', text: 'Automation: day-1 welcome message.' },
          { who: 'biz', text: 'Great work today! 🔥 How did you find it? Reply with a number from 1 (too easy) to 5 (I am broken).', t: '20:00' }
        ], choices: [{ label: '4 😅', go: 'day3' }, { label: '2', go: 'day3' }] },
        day3: { msgs: [
          { who: 'biz', text: 'Thanks! The coach will keep that in mind next time.', t: '20:01' },
          { who: 'day', text: '3 days later' },
          { who: 'note', text: 'Automation: day-3 check-in to turn the trial into a membership.' },
          { who: 'biz', text: 'Hi! Ready for round two? Join this week and your first month is R499 instead of R649. Want me to hold a spot in Saturday team WOD at 08:00?', t: '10:00' }
        ], choices: [{ label: 'Yes, sign me up', go: 'join' }, { label: 'Maybe later', go: 'later' }] },
        join: { msgs: [{ who: 'biz', text: 'Awesome! Our front desk will send your sign-up link. See you Saturday 💪', t: '10:01' }, { who: 'note', text: 'Automation: the owner gets a "ready to join" alert.' }], choices: [] },
        later: { msgs: [{ who: 'biz', text: 'All good. The offer is open until Sunday. Just reply here when you are ready.', t: '10:01' }], choices: [] }
      }
    },

    'ember-coffee': {
      name: 'Ember Coffee Co.', initials: 'EC', status: 'Demo business · replies instantly',
      scenes: {
        start: { msgs: [
          { who: 'day', text: 'Today' },
          { who: 'me', text: 'Morning! Can I order ahead?', t: '07:12' },
          { who: 'biz', text: 'Morning! ☕ Yes. What can we get started for you?', t: '07:12' }
        ], choices: [{ label: 'Flat white + croissant', go: 'order' }, { label: 'Do you do catering?', go: 'catering' }] },
        order: { msgs: [
          { who: 'biz', text: 'One flat white and a croissant. That is R60 with our Monday to Wednesday special. 🙌\n\nWhen will you collect?', t: '07:12' }
        ], choices: [{ label: 'In 10 minutes', go: 'ready' }, { label: 'In 30 minutes', go: 'ready' }] },
        ready: { msgs: [
          { who: 'biz', text: '✅ Order in! We will message you when it is ready at the counter. Pay when you collect: card, cash or SnapScan.', t: '07:13' },
          { who: 'note', text: 'Automation: order printed for the barista with the pickup time.' },
          { who: 'biz', text: 'Your order is ready at the counter ☕', t: '07:21' }
        ], choices: [{ label: 'Do you do catering?', go: 'catering' }] },
        catering: { msgs: [
          { who: 'biz', text: 'We do! Breakfast platters for 10 start at R1,250. A few quick questions so we can quote:\n\nHow many people?', t: '07:22' }
        ], choices: [{ label: 'About 20', go: 'cat2' }, { label: 'About 50', go: 'cat2' }] },
        cat2: { msgs: [
          { who: 'biz', text: 'Great. What date, and is it delivery or collection?', t: '07:22' },
          { who: 'me', text: 'Friday 12th, delivery to our office in Umhlanga', t: '07:23' },
          { who: 'biz', text: 'Thanks! Our catering manager will send a quote with menu options today.', t: '07:23' },
          { who: 'note', text: 'Automation: the owner gets the enquiry with headcount, date and address in one message.' }
        ], choices: [] }
      }
    },

    'smile-point-dental': {
      name: 'Smile Point Dental', initials: 'SP', status: 'Demo business · replies instantly',
      scenes: {
        start: { msgs: [
          { who: 'day', text: 'Today' },
          { who: 'me', text: 'Hi, are you open tomorrow? I need a check-up', t: '21:30' },
          { who: 'biz', text: 'Hi! Thanks for contacting Smile Point Dental. Our practice is closed for the night, but I can help you book. 🦷\n\nTomorrow we have:\n• 08:30\n• 13:00\n• 16:15', t: '21:30' }
        ], choices: [{ label: '13:00', go: 'aid' }, { label: 'Do you take medical aid?', go: 'medaid' }, { label: 'I have a toothache', go: 'pain' }] },
        medaid: { msgs: [
          { who: 'biz', text: 'Yes, we accept most major medical aids and can claim directly where your plan allows. Please bring your card. Which time works for you?', t: '21:31' }
        ], choices: [{ label: '13:00', go: 'aid' }, { label: '16:15', go: 'aid' }] },
        pain: { msgs: [
          { who: 'biz', text: 'Sorry to hear that. I will flag this as urgent for our reception team, who will call you when we open at 08:00 to fit you in. If you have severe swelling or trouble breathing, please go to your nearest emergency unit.', t: '21:31' },
          { who: 'note', text: 'Automation: clinical questions are never answered by the bot. They go to the practice team.' }
        ], choices: [{ label: 'Book 08:30 for now', go: 'aid' }] },
        aid: { msgs: [
          { who: 'biz', text: 'Lovely. Please send your full name, and let us know if you are on medical aid or paying cash.', t: '21:32' },
          { who: 'me', text: 'Ayesha Khan, I am on medical aid', t: '21:32' },
          { who: 'biz', text: '✅ Booked for tomorrow. Please arrive 10 minutes early. Reply CHANGE to move your appointment.', t: '21:32' },
          { who: 'note', text: 'Automation: appointment added to the practice diary.' },
          { who: 'day', text: 'Tomorrow, 07:30' },
          { who: 'biz', text: 'Good morning Ayesha, a reminder of your appointment at Smile Point Dental today. Reply 1 to confirm or 2 to reschedule.', t: '07:30' }
        ], choices: [{ label: '1', go: 'end' }, { label: '2', go: 'end2' }] },
        end: { msgs: [{ who: 'biz', text: 'Thank you, see you soon! 😊', t: '07:31' }], choices: [] },
        end2: { msgs: [{ who: 'biz', text: 'No problem. Our reception team will message you this morning with new times.', t: '07:31' }], choices: [] }
      }
    },

    'khumalo-venter-attorneys': {
      name: 'Khumalo & Venter Attorneys', initials: 'KV', status: 'Demo business · replies instantly',
      scenes: {
        start: { msgs: [
          { who: 'day', text: 'Today' },
          { who: 'me', text: 'Hi, do you handle divorces?', t: '21:18' },
          { who: 'biz', text: 'Good evening, and thank you for contacting Khumalo & Venter Attorneys. Yes, Mr Venter handles divorce and family matters.\n\nI am the firm\'s automated assistant, so I can\'t give legal advice, but I can book you a 30-minute consultation with him. Would a morning or an afternoon suit you better?', t: '21:18' }
        ], choices: [{ label: 'Morning', go: 'slots' }, { label: 'How much is a consultation?', go: 'fee' }, { label: 'Can you just advise me now?', go: 'advice' }] },
        fee: { msgs: [
          { who: 'biz', text: 'A first consultation is R950 for 30 minutes, in person at our Lynnwood office or online. After that you get a written fee estimate before any work starts.\n\nMorning or afternoon?', t: '21:19' }
        ], choices: [{ label: 'Morning', go: 'slots' }] },
        advice: { msgs: [
          { who: 'biz', text: 'I understand. Every situation is different, so only an attorney can advise you, and that happens in the consultation.\n\nIf something is urgent, such as a protection order, reply URGENT and an attorney will call you first thing tomorrow. If you are in danger right now, please call 10111.', t: '21:19' },
          { who: 'note', text: 'Automation: the assistant never answers legal questions. Anything about a case is passed to an attorney.' }
        ], choices: [{ label: 'URGENT', go: 'urgent' }, { label: 'Not urgent, book a morning', go: 'slots' }] },
        urgent: { msgs: [
          { who: 'biz', text: 'Thank you. I have marked this as urgent. An attorney will call you tomorrow at 08:00. What is the best number to reach you on?', t: '21:20' },
          { who: 'me', text: 'This number is fine', t: '21:20' },
          { who: 'note', text: 'Automation: the attorney on duty gets an "Urgent: call at 08:00" alert with the client\'s number.' },
          { who: 'biz', text: 'Noted. Speak to you in the morning.', t: '21:20' }
        ], choices: [] },
        slots: { msgs: [
          { who: 'biz', text: 'Mr Venter has these morning slots:\n• Tue 09:30\n• Wed 08:30\n• Thu 10:00', t: '21:20' }
        ], choices: [{ label: 'Tue 09:30', go: 'name' }, { label: 'Thu 10:00', go: 'name' }] },
        name: { msgs: [
          { who: 'biz', text: 'Lovely. Please send your full name, and let us know if you prefer to meet in person or online.', t: '21:21' },
          { who: 'me', text: 'Nomsa Dlamini, in person please', t: '21:21' },
          { who: 'biz', text: '✅ Booked, Nomsa: a consultation with Mr Venter at our Lynnwood office. Please bring your ID and, if you have it, your marriage certificate. Reply CHANGE to move it.', t: '21:21' },
          { who: 'note', text: 'Automation: booking added to the attorney\'s diary with the matter type. No case details are stored in the chat.' },
          { who: 'day', text: 'Day before' },
          { who: 'biz', text: 'Good afternoon Nomsa, a reminder of your consultation with Mr Venter tomorrow. Reply 1 to confirm or 2 to reschedule.', t: '15:00' }
        ], choices: [{ label: '1', go: 'end' }, { label: '2', go: 'resched' }] },
        resched: { msgs: [
          { who: 'biz', text: 'No problem. Mr Venter also has Wed 14:00 or Fri 09:00. Which suits you?', t: '15:02' }
        ], choices: [{ label: 'Fri 09:00', go: 'end' }] },
        end: { msgs: [{ who: 'biz', text: 'Thank you, Nomsa. See you then.', t: '15:02' }], choices: [] }
      }
    },

    'sunline-solar': {
      name: 'Sunline Solar KZN', initials: 'SS', status: 'Demo business · replies instantly',
      scenes: {
        start: { msgs: [
          { who: 'day', text: 'Today' },
          { who: 'me', text: 'Hi, how much for solar?', t: '19:42' },
          { who: 'biz', text: 'Hi! ☀️ Thanks for messaging Sunline Solar. Every home is different, so 3 quick questions and we can give you a proper quote.\n\nFirst: roughly how much is your monthly electricity bill?', t: '19:42' }
        ], choices: [{ label: 'About R2,500', go: 'q2' }, { label: 'R4,000 or more', go: 'q2' }, { label: 'I just want backup power', go: 'q2' }] },
        q2: { msgs: [
          { who: 'biz', text: 'Thanks. When the power goes off, what must keep running?', t: '19:43' }
        ], choices: [{ label: 'Lights, Wi-Fi, TV, fridge', go: 'q3' }, { label: 'Everything, incl. geyser and pool pump', go: 'q3' }] },
        q3: { msgs: [
          { who: 'biz', text: 'Got it. Last one: could you send a photo of your DB board? It shows us what wiring we are working with.', t: '19:43' }
        ], choices: [{ label: '📷 Send photo', go: 'photo', silent: true }] },
        photo: { msgs: [
          { who: 'img', text: 'Photo of the DB board' },
          { who: 'me', text: 'Here you go. We are in Umhlanga', t: '19:44' },
          { who: 'biz', text: 'Perfect, thank you! As a rough guide, homes like yours usually need a 5 kW hybrid system, from R95,000 installed. Sipho will send you a sized, written quote by tomorrow 12:00.', t: '19:44' },
          { who: 'note', text: 'Automation: the owner gets one summary with the bill, essentials, area and DB board photo, ready to quote.' },
          { who: 'day', text: '3 days later' },
          { who: 'note', text: 'Automation: friendly follow-up when a quote has had no reply.' },
          { who: 'biz', text: 'Hi! Just checking you got Sipho\'s quote. Happy to answer any questions, or we can book a free site visit to check the roof.', t: '10:00' }
        ], choices: [{ label: 'Book a site visit', go: 'visit' }, { label: 'Still thinking', go: 'later' }] },
        visit: { msgs: [
          { who: 'biz', text: 'Great. Sipho can come Saturday 09:00 or Monday 14:00. Which suits you?', t: '10:02' }
        ], choices: [{ label: 'Saturday 09:00', go: 'booked' }] },
        booked: { msgs: [
          { who: 'biz', text: '✅ Booked: free site visit on Saturday at 09:00. Sipho will WhatsApp you when he is on his way.', t: '10:02' },
          { who: 'note', text: 'Automation: visit added to the installer\'s calendar with the address and photos.' }
        ], choices: [] },
        later: { msgs: [{ who: 'biz', text: 'No rush at all. The quote is valid for 30 days. Just reply here when you are ready.', t: '10:02' }], choices: [] }
      }
    },

    'kestrel-auto': {
      name: 'Kestrel Auto & Panel', initials: 'KA', status: 'Demo business · replies instantly',
      scenes: {
        start: { msgs: [
          { who: 'day', text: 'Today' },
          { who: 'note', text: 'You called Kestrel at 10:24. Nobody could answer (they were under a car).' },
          { who: 'note', text: 'Automation: missed-call text-back sent within seconds.' },
          { who: 'biz', text: 'Hi, sorry we missed your call! This is Kestrel Auto & Panel. We are in the workshop right now 🔧 How can we help?', t: '10:24' }
        ], choices: [{ label: 'Book a service', go: 'service' }, { label: 'My car was in an accident', go: 'accident' }, { label: 'A warning light came on', go: 'light' }] },

        service: { msgs: [
          { who: 'biz', text: 'Sure! What car is it, and roughly how many km is it on?', t: '10:25' },
          { who: 'me', text: '2017 VW Polo, about 95,000 km', t: '10:25' },
          { who: 'biz', text: 'Thanks. At 95,000 km a major service is due. For a Polo it is R2,950, with oil, filters, plugs and a 40-point check. We quote any extra work before we do it.\n\nWe have space for a drop-off at 07:30 on:\n• Tuesday\n• Thursday', t: '10:25' }
        ], choices: [{ label: 'Tuesday', go: 'booked' }, { label: 'Thursday', go: 'booked' }, { label: 'Can I wait for it?', go: 'wait' }] },
        wait: { msgs: [
          { who: 'biz', text: 'A major service takes most of the day, so it is best to drop it off. We can give you a lift to Pinetown or the Westville taxi rank if you need one. Tuesday or Thursday?', t: '10:26' }
        ], choices: [{ label: 'Tuesday', go: 'booked' }, { label: 'Thursday', go: 'booked' }] },
        booked: { msgs: [
          { who: 'biz', text: '✅ Booked: major service, drop-off at 07:30. What name should we put it under?', t: '10:26' },
          { who: 'me', text: 'Sanele', t: '10:27' },
          { who: 'biz', text: 'Thanks Sanele, see you then! Please bring your service book if you have it.', t: '10:27' },
          { who: 'note', text: 'Automation: booking added to the workshop diary with the car and mileage.' },
          { who: 'day', text: 'Service day' },
          { who: 'note', text: 'Automation: the mechanic sends a job update from the workshop. No phone tag.' },
          { who: 'biz', text: 'Hi Sanele, your Polo is on the lift. The front brake pads are down to 3 mm, so we recommend replacing them for R1,100 extra.\n\nReply YES to go ahead or NO to leave them for now.', t: '11:40' }
        ], choices: [{ label: 'YES', go: 'approved' }, { label: 'NO', go: 'declined' }] },
        approved: { msgs: [
          { who: 'biz', text: '👍 Thanks, we will fit them now.', t: '11:41' },
          { who: 'note', text: 'Automation: the customer\'s OK is saved with the job card, in writing.' },
          { who: 'biz', text: '✅ Your Polo is ready for collection! Total R4,050 (service R2,950 + brake pads R1,100). Pay by card, EFT or SnapScan when you collect. We close at 17:00.', t: '15:20' },
          { who: 'note', text: 'Automation: a reminder goes out when the next service is due.' }
        ], choices: [{ label: '🙏 On my way', go: 'end' }] },
        declined: { msgs: [
          { who: 'biz', text: 'No problem, we have noted it on your invoice so you can keep an eye on them.', t: '11:41' },
          { who: 'biz', text: '✅ Your Polo is ready for collection! Total R2,950. Pay by card, EFT or SnapScan when you collect. We close at 17:00.', t: '15:20' },
          { who: 'note', text: 'Automation: a reminder goes out when the next service is due.' }
        ], choices: [{ label: '🙏 On my way', go: 'end' }] },
        end: { msgs: [{ who: 'biz', text: 'See you just now! 🚗', t: '15:21' }], choices: [] },

        accident: { msgs: [
          { who: 'biz', text: 'Sorry to hear that 😟 Is everyone OK? We can sort out the repair and help with the insurance side.\n\nPlease send a few photos of the damage.', t: '10:25' }
        ], choices: [{ label: '📷 Send photos', go: 'photos', silent: true }] },
        photos: { msgs: [
          { who: 'img', text: 'Photos of the damage' },
          { who: 'me', text: 'Front bumper and left side. Toyota Corolla', t: '10:26' },
          { who: 'biz', text: 'Thanks. Is this going through insurance, or are you paying yourself?', t: '10:26' }
        ], choices: [{ label: 'Through insurance', go: 'insurance' }, { label: 'Paying myself', go: 'cash' }] },
        insurance: { msgs: [
          { who: 'biz', text: 'We work with all the major insurers. Send us your claim number when you have it, and we will send the quote and photos straight to your insurer.\n\nCan you bring the car in for a free assessment? It takes about 15 minutes.', t: '10:27' }
        ], choices: [{ label: 'Tomorrow at 08:00', go: 'assess' }, { label: 'Saturday morning', go: 'assessSat' }] },
        cash: { msgs: [
          { who: 'biz', text: 'From the photos it looks like the front bumper and left fender. As a rough guide, that is usually R4,500 to R7,500, including paint matching.\n\nWe give a firm written quote after a free 15-minute look. When can you pop in?', t: '10:27' }
        ], choices: [{ label: 'Tomorrow at 08:00', go: 'assess' }, { label: 'Saturday morning', go: 'assessSat' }] },
        assess: { msgs: [
          { who: 'biz', text: '✅ Booked: free assessment tomorrow at 08:00 at our New Germany workshop. Ask for Riaan at the panel shop.', t: '10:28' },
          { who: 'note', text: 'Automation: the owner gets one message with the photos, car and insurance details, ready to quote.' }
        ], choices: [] },
        assessSat: { msgs: [
          { who: 'biz', text: '✅ Booked: free assessment on Saturday at 09:00 at our New Germany workshop. Ask for Riaan at the panel shop.', t: '10:28' },
          { who: 'note', text: 'Automation: the owner gets one message with the photos, car and insurance details, ready to quote.' }
        ], choices: [] },

        light: { msgs: [
          { who: 'biz', text: 'Can you send a photo of the dashboard? And is the car driving normally?', t: '10:25' }
        ], choices: [{ label: '📷 Send photo', go: 'lightPhoto', silent: true }] },
        lightPhoto: { msgs: [
          { who: 'img', text: 'Photo of the dashboard warning light' },
          { who: 'me', text: 'It\'s the orange engine light. Car seems fine', t: '10:26' },
          { who: 'biz', text: 'Thanks. An orange engine light means the car has stored a fault code, and we need to read it. It is usually fine to drive gently to us. If the light flashes or the car loses power, pull over and call us.\n\nA computer diagnostic is R450 and takes about 30 minutes while you wait. Want a slot?', t: '10:27' }
        ], choices: [{ label: 'Tomorrow at 08:00', go: 'diag' }, { label: 'How much to fix it?', go: 'fixCost' }] },
        fixCost: { msgs: [
          { who: 'biz', text: 'It depends on the fault. It could be a sensor of a few hundred rand, or something bigger, which is why we read the code first. If we do the repair, the R450 comes off the bill.\n\nShall I book tomorrow at 08:00?', t: '10:28' }
        ], choices: [{ label: 'Yes please', go: 'diag' }] },
        diag: { msgs: [
          { who: 'biz', text: '✅ Booked: diagnostic tomorrow at 08:00, about 30 minutes while you wait. We will tell you what the fault is and what it costs to fix before we touch anything.', t: '10:28' },
          { who: 'note', text: 'Automation: booking added to the diary with the warning-light photo attached.' }
        ], choices: [] }
      }
    }
  };
  CHATS.hero = CHATS['fade-republic'];

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STEP = reduce ? 0 : 650;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function Sim(root) {
    var key = root.getAttribute('data-chat');
    var chat = CHATS[key];
    if (!chat) return;
    var timers = [];
    root.innerHTML = '';

    var head = el('div', 'cs-head');
    var av = el('span', 'cs-avatar', chat.initials); av.setAttribute('aria-hidden', 'true');
    var title = el('div', 'cs-title');
    title.appendChild(el('strong', null, chat.name));
    title.appendChild(el('span', null, chat.status));
    var restart = el('button', 'cs-restart', 'Restart');
    restart.type = 'button';
    restart.setAttribute('aria-label', 'Restart the ' + chat.name + ' conversation');
    head.appendChild(av); head.appendChild(title); head.appendChild(restart);

    var log = el('div', 'cs-log');
    log.setAttribute('role', 'log');
    log.setAttribute('aria-live', 'polite');
    log.setAttribute('aria-label', 'Conversation with ' + chat.name);
    log.tabIndex = 0;

    var replies = el('div', 'cs-replies');
    replies.setAttribute('role', 'group');
    replies.setAttribute('aria-label', 'Reply options');
    replies.setAttribute('data-empty', '');

    root.appendChild(head); root.appendChild(log); root.appendChild(replies);

    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function scroll() { log.scrollTop = log.scrollHeight; }

    function addMsg(m) {
      var node;
      if (m.who === 'day') { node = el('div', 'cs-day', m.text); }
      else if (m.who === 'img') {
        node = el('div', 'cs-msg cs-msg--out cs-msg--img');
        var ph = el('div', 'cs-photo', '📷 ' + m.text);
        node.appendChild(ph);
      } else {
        var cls = m.who === 'me' ? 'cs-msg cs-msg--out' : m.who === 'note' ? 'cs-msg cs-msg--note' : 'cs-msg cs-msg--in';
        node = el('div', cls);
        var who = m.who === 'me' ? 'You' : m.who === 'note' ? 'Note' : chat.name;
        var sr = el('span', 'visually-hidden', who + ': ');
        node.appendChild(sr);
        node.appendChild(document.createTextNode(m.text));
        if (m.t) { var t = el('time', null, m.t + (m.who === 'me' ? ' ✓✓' : '')); node.appendChild(t); }
      }
      log.appendChild(node);
      scroll();
    }

    function play(sceneName) {
      var scene = chat.scenes[sceneName];
      if (!scene) return;
      replies.innerHTML = '';
      var delay = 0;
      scene.msgs.forEach(function (m) {
        if (m.who === 'biz' && STEP) {
          var typingAt = delay;
          timers.push(setTimeout(function () {
            var ty = el('div', 'cs-typing'); ty.setAttribute('aria-hidden', 'true');
            ty.appendChild(el('i')); ty.appendChild(el('i')); ty.appendChild(el('i'));
            ty.className += ' cs-typing-live';
            log.appendChild(ty); scroll();
          }, typingAt));
          delay += STEP;
        }
        timers.push(setTimeout(function () {
          var live = log.querySelector('.cs-typing-live');
          if (live) live.remove();
          addMsg(m);
        }, delay));
        delay += STEP ? (m.who === 'day' ? 200 : 400) : 0;
      });
      timers.push(setTimeout(function () { showChoices(scene.choices || []); }, delay));
    }

    function showChoices(choices) {
      replies.innerHTML = '';
      replies.setAttribute('data-empty', choices.length ? '' : 'End of demo. Tap Restart to try again.');
      choices.forEach(function (c, i) {
        var b = el('button', 'cs-reply', c.label);
        b.type = 'button';
        b.addEventListener('click', function () {
          var hadFocus = replies.contains(document.activeElement);
          replies.innerHTML = '';
          if (!c.silent) addMsg({ who: 'me', text: c.label, t: '' });
          play(c.go);
          if (hadFocus) log.focus({ preventScroll: true });
        });
        replies.appendChild(b);
      });
    }

    function reset() {
      clearTimers();
      log.innerHTML = '';
      replies.innerHTML = '';
      replies.setAttribute('data-empty', '');
      play('start');
    }
    restart.addEventListener('click', reset);

    // Start when the phone scrolls into view
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { io.disconnect(); reset(); }
      }, { threshold: 0.25 });
      io.observe(root);
    } else { reset(); }
  }

  function init() { document.querySelectorAll('.chat-sim[data-chat]').forEach(Sim); }
  if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
})();
