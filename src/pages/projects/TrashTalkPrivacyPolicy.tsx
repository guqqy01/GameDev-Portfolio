import type { GamePageSidebarSection } from '../../types';


export const gamePageSections : GamePageSidebarSection ={
    label: 'Scene Explorer',
    sections: [
        {
            key: 'home',
            label: 'Privacy Policy',
            icon: '◉',
            header:(
                <>
                  <div className="hero-eyebrow">// Privacy Policy</div>
                    <div className="hero-name">Privacy Policy for Trash Talk</div>
                    <div className="hero-title">Effective date: 14 December 2026 <br/> Last updated: 14 December 2026</div>
                </>),
        },
        {
          key: 'Who we are',
          label: '1. Who we are',
          icon: '◉',
          content: (<>
              <p>
                Trash talk is a mobile game for Android published by Dale Gush. 
                This policy explains what information is collected when you play the Game, how it is used, and the choices you have. 
                If you have any questions, contact us at guqqy.dev@gmail.com.
              </p>
            </>),
        },
        {
          key: 'The short version',
          label: '2. The short version',
          icon: '◉',
          content: (<>
              <p>
                • The Game does not ask you to create an account, and we do not collect your name, email address or other contact details through it.<br/>
                • Your progress, settings and scores are stored on your own device.<br/>
                • The Game shows optional rewarded ads from Google AdMob. When an ad is loaded or shown, Google collects some information from your device, described below.<br/>
                • We do not sell your personal information.
              </p>
            </>),
        },
        {
          key: 'Information collected',
          label: '3. Information collected',
          icon: '◉',
          content: (<>
              <p>
                3.1 Information stored on your device<br/>
                The Game saves things like your settings, difficulty choice, progress and high scores on your device. This information is not sent to us. It is removed when you uninstall the Game or clear its data in your device settings.<br/><br/>
                3.2 Information collected by Google AdMob<br/>
                The Game uses the Google Mobile Ads SDK to show rewarded ads. According to Google, this SDK automatically collects and shares the following types of information for advertising, analytics and fraud prevention:<br/>
                • IP address. This may be used to estimate your general location.<br/>
                • Device and account identifiers, such as your Android advertising ID and an app set ID, and where applicable identifiers related to Google accounts signed in on your device.<br/>
                • Product interactions, such as app launches, taps and video views.<br/>
                • Diagnostic information, such as app launch time, hang rate and energy usage.<br/>
                This information is collected and handled by Google, not by us. We do not receive it in a form that identifies you. We only see summary reports from AdMob, such as the number of ads shown and the revenue they earned.<br/><br/>
                3.3 Your consent choices<br/>
                If you are in a region where the law requires your consent for advertising, the Game shows a consent message provided by Google (the User Messaging Platform) the first time you play. Your choices are stored on your device, and we do not receive them.<br/><br/>
                3.4 What we do not collect<br/>
                The Game does not collect your precise location, contacts, photos, files, camera or microphone data, and it does not include any social media login.
              </p>
            </>),
        },
        {
          key: 'How the information is used',
          label: '4. How the information is used',
          icon: '◉',
          content: (<>
              <p>
                Information collected by Google AdMob is used to:<br/>
                • Deliver and measure the ads shown in the Game<br/>
                • Choose ads that may be more relevant to you (personalized ads), where you have allowed this<br/>
                • Prevent fraud and abuse<br/>
                • Understand and improve ad and app performance<br/>
                We use the summary reports to understand how the ads perform and to keep the Game free to play.
              </p>
            </>),
        },
        {
          key: 'Rewarded ads and your choices',
          label: '5. Rewarded ads and your choices',
          icon: '◉',
          content: (<>
              <p>
                The Game only shows rewarded ads. These appear only when you choose to watch one, for example to receive an upgrade or extra lives. You can always choose not to watch an ad.<br/>
                You can also control how ads use your information:<br/>
                • Consent settings. If a consent message is shown to you, you can change your choice later from the privacy settings option in the Game's menu, where it is available.<br/>
                • Advertising ID. On Android you can reset your advertising ID or opt out of ad personalization in your device settings, usually under Settings {'>'} Google {'>'} Ads (the exact path varies by device).<br/>
                • Learn more. To see how Google uses information from apps that use its services, visit https://policies.google.com/technologies/partner-sites. Google's own privacy policy is at https://policies.google.com/privacy.
              </p>
            </>),
        },
        {
          key: 'Sharing of information',
          label: '6. Sharing of information',
          icon: '◉',
          content: (<>
              <p>
                The Game shares information only with Google, through the Google Mobile Ads SDK, as described above. We do not sell your personal information, and we do not share it with other advertisers, data brokers or third parties ourselves.<br/>
                We may disclose information if we are required to by law.
              </p>
            </>),
        },
        {
          key: 'Childrens privacy',
          label: '7. Childrens privacy',
          icon: '◉',
          content: (<>
              <p>
                The Game is not directed at children under [13 / 16 / the age you set in Play Console] and we do not knowingly collect personal information from children. If you are a parent or guardian and think a child has provided information through the Game, please contact us at guqqy.dev@gmail.com and we will help.
              </p>
            </>),
        },
        {
          key: 'Data retention and deletion',
          label: '8. Data retention and deletion',
          icon: '◉',
          content: (<>
              <p>
                We do not keep any personal information about you, because the Game does not send any to us. Game data stored on your device is deleted when you uninstall the Game or clear its data. Information that Google collects through AdMob is kept and deleted according to Google's own policies, and you can manage it through your Google account settings.
              </p>
            </>),
        },
        {
          key: 'Security',
          label: '9. Security',
          icon: '◉',
          content: (<>
              <p>
                According to Google, the data collected by the Google Mobile Ads SDK is encrypted in transit. No method of electronic transmission or storage is completely secure, so we cannot guarantee absolute security.
              </p>
            </>),
        },
        {
          key: 'International data transfers',
          label: '10. International data transfers',
          icon: '◉',
          content: (<>
              <p>
                Google processes information in countries other than your own, including the United States. Where required, Google uses legal mechanisms to protect information transferred across borders.
              </p>
            </>),
        },
        {
          key: 'Your rights',
          label: '11. Your rights',
          icon: '◉',
          content: (<>
              <p>
                Depending on where you live (for example, the European Economic Area, the United Kingdom, or some US states), you may have rights over your personal information, such as the right to access it, correct it, delete it, object to certain processing, and withdraw consent at any time. Because the personal information collected through ads is handled by Google, you can exercise most of these rights through your Google account settings and Google's privacy tools. You can also contact us at  guqqy.dev@gmail.com, and we will do what we can to help.<br/>
                If you are in the EEA or UK and believe your data has been handled unlawfully, you have the right to complain to your local data protection authority.
              </p>
            </>),
        },
        {
          key: 'Changes to this policy',
          label: '12. Changes to this policy',
          icon: '◉',
          content: (<>
              <p>
                We may update this policy from time to time, for example if we add new features or advertising partners. We will post the new version in the Game's store listing and update the date at the top. Please check it from time to time.
              </p>
            </>),
        },
        {
          key: 'Contact us',
          label: '13. Contact us',
          icon: '◉',
          content: (<>
              <p>
                Dale Gush<br/><br/>
                Email:  guqqy.dev@gmail.com<br/><br/>
                https://guqqy01.github.io/GameDev-Portfolio/#/Contact<br/><br/>
              </p>
            </>),
        },
    ]
};