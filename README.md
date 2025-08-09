# Mind Moss 🧠🌿

Hey there! This is my study app that I built to help me (and hopefully you too!) stay focused while studying. It's got a timer, login system, and some other cool stuff.

## What does it do?

**User Accounts** 👤
- You can sign up and log in
- Your password is safe (I used proper encryption and stuff)
- Forgot your password? No worries, there's a reset option

**Study Timer** ⏰
- It's a 25-minute timer (Pomodoro technique - really works!)
- You can start, pause, and reset it
- Only works if you're logged in (so you don't cheat yourself 😉)

**Database** 💾
- Keeps track of your account info
- Stores your study sessions
- Everything is saved properly

## How I built this

I used:
- **Node.js & Express** for the backend (the server stuff)
- **SQLite** for the database (stores all the data)
- **HTML, CSS, JavaScript** for the frontend (what you see)
- **JWT** for login security (keeps hackers away)

## Want to try it out?

1. **Download my code:**
   ```bash
   git clone https://github.com/disha05pandey/Mind-Moss.git
   cd Mind-Moss
   ```

2. **Install the required stuff:**
   ```bash
   npm install
   ```

3. **Create a secret file (.env):**
   ```bash
   # Make a file called .env and put this in it:
   JWT_SECRET=put-any-random-text-here
   NODE_ENV=development
   ```

4. **Start the app:**
   ```bash
   npm run dev
   ```

5. **Open it in your browser:**
   - Main page: http://localhost:3000
   - Login/Signup: http://localhost:3000/static/auth.html
   - Study Timer: http://localhost:3000/static/timer.html

## How to use it

1. Go to the auth page and create an account
2. Log in with your email and password
3. Click on the Study Timer
4. Hit start and focus for 25 minutes!
5. Take a break when the timer goes off

## My file structure

```
Mind-Moss/
├── backend/           # Server-side code
├── frontend/public/   # Web pages
├── database/          # Where data is stored
└── package.json       # Project info
```

## Problems I faced

- Getting the database to work properly took forever
- Making sure passwords are secure was tricky
- The timer had some bugs with pausing/resuming

## What I learned

- How to build a proper login system
- Database management with SQLite
- How to connect frontend and backend
- Git and GitHub (obviously, since you're reading this!)

## Want to help make it better?

Feel free to:
- Report bugs you find
- Suggest new features
- Fix my messy code 😅

## Future plans

- Add different timer lengths (15, 30, 45 minutes)
- Study statistics and progress tracking
- Maybe add some study music?
- Better mobile design

---

Made by a student, for students! Hope this helps you study better 📚✨

*PS: If something breaks, don't blame me... but do let me know so I can fix it! 😊*