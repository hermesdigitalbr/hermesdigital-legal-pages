export default function Support() {
  return (
    <>
      <header>
        <h1>Support & Feedback — Lull</h1>
        <p>We're here to help. Reach out anytime.</p>
      </header>

      <h2>Get In Touch</h2>

      <p>
        Have a question, found a bug, or just want to say hi? We'd love to hear from you.
      </p>

      <h3>Email</h3>
      <p>
        <strong>hello@lull.app</strong><br />
        We read every message and try to respond within 24 hours.
      </p>

      <h2>Common Questions</h2>

      <h3>Is my data safe?</h3>
      <p>
        Yes. Lull is offline-first — all your baby's sleep logs live on your device only. We don't store your data on our servers. Your device's security (passcode, Face ID) protects everything.
      </p>

      <h3>Can I export my data?</h3>
      <p>
        Yes. Tap "Export summary" in the You tab to generate a PDF of your baby's sleep data from the past 7 days. Use this to share with pediatricians or daycare staff. You're always in control of your data.
      </p>

      <h3>What happens if I uninstall Lull?</h3>
      <p>
        Your data is stored on your device and will be deleted when you uninstall the App. We have no copies of your data on servers. If you sign in with Apple, that authentication is separate and is managed by Apple.
      </p>

      <h3>Does Lull send notifications?</h3>
      <p>
        Only if you enable them. Lull can send optional notifications for:
        <ul>
          <li>Predicted nap windows ("Nap window opening in 30 minutes")</li>
          <li>Morning sleep reports ("Your baby slept 10.5 hours last night")</li>
        </ul>
        You can disable these anytime in Settings (You tab → Notifications).
      </p>

      <h3>What's the red theme for?</h3>
      <p>
        The red theme is designed for co-sleeping parents. Night-vision cells in your eyes are far less sensitive to red light than to blue or green, so you can use Lull at 3am without disrupting your baby's sleep or waking yourself fully. It's a small but powerful feature for families who share a bed.
      </p>

      <h3>I signed in with Apple — will my data sync to iCloud?</h3>
      <p>
        No. Sign in with Apple is optional and is purely for account identity. Your sleep logs remain local to your device and are not synced to iCloud. Signing in lets us restore your identity on a new device in the future (Pilar 14 feature, coming post-v1).
      </p>

      <h3>How are wake windows calculated?</h3>
      <p>
        Lull uses your baby's age to predict ideal nap windows based on published sleep science. As you log more sleeps, the predictions refine. See the "?" icon next to "Next nap window" in the app for an explanation of the current prediction.
      </p>

      <h3>Does Lull track my location or use my microphone?</h3>
      <p>
        No. Lull only needs permission to send notifications (optional) and to access your photo library when exporting PDFs. We never access location, microphone, camera, or contacts.
      </p>

      <h2>Feedback & Feature Requests</h2>

      <p>
        Have an idea for Lull? Love a feature? Want to suggest something? Email us at <strong>hello@lull.app</strong>. We read everything and regularly implement user suggestions.
      </p>

      <h2>Report a Bug</h2>

      <p>
        If you've found a bug, please send us:
      </p>
      <ul>
        <li>What you were doing when it happened</li>
        <li>What you expected to happen</li>
        <li>What actually happened</li>
        <li>Your iPhone model and iOS version (Settings → General → About)</li>
      </ul>

      <p>
        Email: <strong>hello@lull.app</strong>
      </p>

      <h2>Terms of Service</h2>

      <p>
        By using Lull, you agree to these terms:
      </p>
      <ul>
        <li><strong>Accuracy:</strong> Lull's sleep predictions are guidelines, not medical advice. Always consult your pediatrician for medical concerns.</li>
        <li><strong>Liability:</strong> Lull is provided "as-is." We are not liable for any decisions you make based on the App's data or predictions.</li>
        <li><strong>Appropriate Use:</strong> Use Lull only for its intended purpose: tracking your own baby's sleep. Do not use it to harm anyone or violate laws.</li>
        <li><strong>Your Account:</strong> You are responsible for keeping your device secure and for any activity using your account.</li>
        <li><strong>Changes:</strong> We may update Lull and these terms at any time. Material changes will be announced in-app.</li>
      </ul>

      <h2>Disclaimer</h2>

      <p>
        <strong>Lull is not medical advice.</strong> Sleep tracking and predictions are tools to help you understand your baby's patterns. Always consult a pediatrician for health concerns, sleep disorders, or medical advice. Hermes Digital is not liable for any decisions or outcomes related to the use of this App.
      </p>

      <p className="last-updated">
        Last updated: June 14, 2026
      </p>
    </>
  );
}
