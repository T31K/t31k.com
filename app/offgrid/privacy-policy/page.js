import Legal, { H2, Mail } from '../_components/Legal';

export const metadata = {
  title: { absolute: 'Privacy Policy | OffGrid' },
  alternates: { canonical: 'https://t31k.com/offgrid/privacy-policy' },
};

export default function Privacy() {
  return (
    <Legal title="Privacy Policy" updated="November 25, 2026">
      <p>
        OffGrid runs AI models on your iPhone. Your chats stay on your device. This policy explains
        what stays there and the few requests that leave it. OffGrid is made by Kaleidoscopical.
      </p>

      <H2>No account</H2>
      <p>OffGrid has no sign-up, login, email or password.</p>

      <H2>What stays on your phone</H2>
      <p>
        Your chats, attached photos, system prompts, imported models and settings are stored on your
        device. The model reads them locally to answer you. We have no servers that receive them and
        we cannot see them. If you back up your iPhone, Apple may include app data in that backup.
      </p>

      <H2>Camera and photos</H2>
      <p>
        If you attach or take a photo for a model that reads images, it is processed on your phone.
      </p>

      <H2>Model list</H2>
      <p>
        When OffGrid opens with a connection, it fetches the current model list from our server at
        api.kaleidoscopical.com. The request contains no chat content. Like any web request, it
        includes your IP address and basic technical details.
      </p>

      <H2>Model downloads</H2>
      <p>
        Model files are downloaded from Hugging Face, and model pages may link there. Hugging Face
        receives your IP address and basic request details under its own privacy policy.
      </p>

      <H2>Purchases</H2>
      <p>
        Purchases are processed by Apple. We never see your payment details. We use RevenueCat to
        confirm and restore purchases. The app contacts RevenueCat when it opens, including before
        any purchase. RevenueCat receives a random app user ID, purchase history and technical
        details such as device type, OS version, country and IP address, under its own privacy
        policy. We use this to unlock what you bought and to understand sales.
      </p>

      <H2>Ads and tracking</H2>
      <p>
        OffGrid has no ads and does not track you across other apps or websites. We do not sell your
        data.
      </p>

      <H2>Deleting your data</H2>
      <p>
        Delete a chat or a model in the app to remove it. Deleting OffGrid removes its chats, models
        and settings from your device. To ask about purchase records held by RevenueCat, or to have
        them deleted, email <Mail />. Apple keeps its own purchase records.
      </p>

      <H2>Children</H2>
      <p>OffGrid is not directed to children under 13, and we do not knowingly collect their data.</p>

      <H2>Changes</H2>
      <p>
        If we update this policy, we will post the new version here with a new date. Questions:{' '}
        <Mail />.
      </p>
    </Legal>
  );
}
