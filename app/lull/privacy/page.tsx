export default function PrivacyPolicy() {
  return (
    <>
      <header>
        <h1>Privacy Policy — Lull</h1>
        <p>Effective date: June 14, 2026</p>
      </header>

      <p>
        Hermes Digital ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how Lull (the "App") collects, uses, discloses, and safeguards your information when you use our mobile application.
      </p>

      <h2>1. Information We Collect</h2>

      <h3>Information You Provide Directly</h3>
      <p>
        When you use Lull, we collect information you voluntarily provide:
      </p>
      <ul>
        <li><strong>Baby Information:</strong> Baby's name, birth date, and age-related data you enter for sleep predictions.</li>
        <li><strong>Sleep Logs:</strong> Times, durations, and notes for naps, night sleep, feeding, and diaper changes.</li>
        <li><strong>Preferences:</strong> Notifications, theme settings (dark/light/red), units (metric/imperial), time format, quiet mode toggle.</li>
        <li><strong>Account (Optional):</strong> If you sign in with Apple, we receive your name and email only if you choose to share them on first authentication. Subsequent sign-ins do not resend this data.</li>
        <li><strong>Feedback:</strong> Any notes, bug reports, or support messages you send us via hello@lull.app or in-app support channels.</li>
      </ul>

      <h3>Information Collected Automatically</h3>
      <p>
        Lull is <strong>offline-first and does not collect or transmit telemetry</strong>. We do NOT collect:
      </p>
      <ul>
        <li>Usage analytics or behavior tracking</li>
        <li>Device identifiers, IDFA, or advertising data</li>
        <li>Location data</li>
        <li>Crash reports or error logs (unless explicitly submitted by you)</li>
      </ul>

      <p>
        <strong>Your data stays on your device.</strong> All sleep logs and preferences are stored locally on your iPhone via the built-in SQLite database.
      </p>

      <h2>2. How We Use Your Information</h2>

      <p>We use your information to:</p>
      <ul>
        <li>Provide sleep predictions and trends based on your baby's age and logged history</li>
        <li>Display notifications about predicted nap windows (if enabled)</li>
        <li>Send optional morning sleep summary reports</li>
        <li>Export PDF summaries for sharing with pediatricians or daycare</li>
        <li>Support your account if you use Sign in with Apple</li>
        <li>Respond to support requests and feedback</li>
        <li>Improve the App and fix bugs</li>
      </ul>

      <p>We do <strong>not</strong> use your data for:</p>
      <ul>
        <li>Marketing or advertising</li>
        <li>Selling or sharing with third parties</li>
        <li>Profiling or behavioral analysis</li>
        <li>Any purpose beyond the above</li>
      </ul>

      <h2>3. Data Security</h2>

      <p>
        Your data is stored locally on your device and is protected by your iPhone's standard security measures (device passcode, biometric authentication). Lull does not use cloud servers or sync your logs to external services.
      </p>

      <p>
        If you use Sign in with Apple, your Apple ID and authentication are handled by Apple's secure authentication system. We do not store your password.
      </p>

      <p>
        While no system is 100% secure, we implement industry-standard practices to protect data within the scope of our offline-first design.
      </p>

      <h2>4. Data Sharing & Third Parties</h2>

      <p>
        Lull does <strong>not</strong> share your data with third parties. Your sleep logs are yours alone. We do not sell, trade, or license your information.
      </p>

      <p>
        <strong>Exception:</strong> You can voluntarily export a PDF summary of your baby's sleep data via the "Export summary" feature in the App to share with pediatricians or daycare staff. This is entirely your choice.
      </p>

      <h2>5. Children's Privacy</h2>

      <p>
        Lull is designed for parents, not for children. We do not knowingly collect information from children under 13. If you are under 13, do not use this App without parental consent.
      </p>

      <h2>6. Your Rights & Data Deletion</h2>

      <p>
        Because all your data is stored locally on your device, you have full control:
      </p>
      <ul>
        <li><strong>Access:</strong> Your data is on your device; you can view it anytime in the App.</li>
        <li><strong>Deletion:</strong> Uninstalling the App deletes all stored data from your device.</li>
        <li><strong>Portability:</strong> You can export your data via the PDF export feature.</li>
      </ul>

      <p>
        We retain no copies of your data on our servers. There is no account database for us to delete. Sign in with Apple is optional and does not sync sleep logs to iCloud.
      </p>

      <h2>7. Contact Us</h2>

      <p>
        If you have questions about this Privacy Policy or our privacy practices, please contact us:
      </p>
      <ul>
        <li><strong>Email:</strong> hello@lull.app</li>
        <li><strong>Website:</strong> https://www.hermesdigital.app/lull</li>
      </ul>

      <h2>8. Changes to This Policy</h2>

      <p>
        We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy in the App and updating the "Effective date" above.
      </p>

      <p className="last-updated">
        Last updated: June 14, 2026
      </p>
    </>
  );
}
