<template>
  <div
    style="
      background: linear-gradient(
        180.42deg,
        rgba(240, 248, 254, 0.04) -20.35%,
        rgba(240, 248, 254, 0.25) -4.93%,
        rgba(240, 248, 254, 0.35) 5.97%,
        rgba(254, 248, 243, 0.8) 70.36%,
        rgba(254, 248, 243, 0.6) 100.34%
      );
    "
  >
    <div class="items-center py-10 px-4 sm:px-8 md:py-16 md:px-12 lg:py-20 lg:px-20">
      <div class="mx-auto w-full flex flex-col rounded-md">
        <CallToActionText
          title="Terms And"
          highlight="Conditions"
          title-class="w-full md:w-[576px] mx-auto"
          descriptionClass=" mb-4 text-[#73849B] P3"
          layout="center"
          class="mb-4"
        />

        <div
          class="mb-10 flex justify-center items-center gap-3 text-sm text-gray-500"
        >
          <span>{{ detail?.date }}</span>
        </div>
      </div>
      <div class="mx-auto text-[#5C6A7C] P5-S">
        <div v-for="(section, index) in detail?.sections" :key="index">
          <p v-if="section.type === 'paragraph'" class="mb-6">
            {{ section.content }}
          </p>
          <h2
            v-if="section.type === 'heading'"
            class="text-lg font-bold text-[#334661] mb-2"
          >
            {{ section.content }}
          </h2>
          <ul v-if="section.type === 'list'" class="list-disc pl-5 mb-6">
            <li
              v-for="(item, itemIndex) in section.content"
              :key="itemIndex"
              class="mb-1"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
    <GetStartedSection />
  </div>
</template>

<script setup lang="ts">
import CallToActionText from "~/components/CallToActionText.vue";
import GetStartedSection from "~/components/GetStartedSection.vue";
const detail = {
  date: "August 24, 2025",
  sections: [
    {
      type: "heading",
      content: "Rights",
    },
    {
      type: "paragraph",
      content:
        "We reserve the right, at any time, to update and change any or all of these Terms of Service, in our sole discretion. If we do so, we will post the modified Terms of Service on www.sociair.com (the “Site”), though we will notify you of any changes that, in our sole discretion, materially impact these Terms of Service. Continued use of the Service after any such changes have been made shall constitute your consent to such changes. If a change has a material adverse impact on you, and you have contracted and prepaid for a certain term, you may notify us within 30 days after being informed of that change that you do not agree with the change. If you do so, we will delay applying the change to you until your prepaid term ends, or, at our sole discretion, allow you to cancel your account, and we will refund any prepaid amount pro rata to you. If you use the Service after your prepaid term ends, all changes will apply to you. You are responsible for regularly reviewing the most current version of these Terms of Service, which are currently available at: https://Sociair.com/terms-conditions . When we change these Terms of Service, we will modify the “Last Revision” date above.",
    },
    {
      type: "heading",
      content: "Customer",
    },
    {
      type: "paragraph",
      content:
        "Wherever used in these Terms of Service, “you”, “your”, “Customer”, or similar terms means the person or legal entity accessing or using the Service. If you are accessing and using the Service on behalf of a company (such as your employer) or other legal entity, you represent and warrant that you have the authority to bind that company or other legal entity to these Terms of Service.",
    },
    {
      type: "heading",
      content: "Account",
    },
    {
      type: "paragraph",
      content:
        "“Account” shall mean an account with Sociair to use the Service;",
    },
    {
      type: "heading",
      content: "Agreement",
    },
    {
      type: "paragraph",
      content:
        "“Agreement” shall mean these Terms of Service, including any annexes thereto which form an integral part thereof and which in their totality, govern your relationship with Sociair;",
    },
    // {
    //   type: "list",
    //   content: [
    //     "Upload or transmit any harmful, offensive, or illegal content;",
    //     "Attempt to gain unauthorized access to the platform or its users' data;",
    //     "Reverse engineer, decompile, or tamper with any part of our codebase;",
    //     "Use automated scripts or bots to interact with the Services in ways not permitted.",
    //   ],
    // },
    {
      type: "heading",
      content: "Confidential Information",
    },
    {
      type: "paragraph",
      content:
        "“Confidential Information” shall mean all information provided by you or us (the “Disclosing Party”)",
    },
    {
      type: "heading",
      content: "Authorized User",
    },
    {
      type: "paragraph",
      content:
        "“Authorized User” means individuals who are directly accessing the Service via an online sign-up process",
    },
    {
      type: "heading",
      content: "Customer Content",
    },
    {
      type: "paragraph",
      content:
        "“Customer Content” means all information and data (including text, files, and other materials) that you submit or upload to the Service.",
    },
    {
      type: "heading",
      content: "Data",
    },
    {
      type: "paragraph",
      content:
        "“Data” shall mean content, data, information, and Confidential Information relating to your business, some of which may not be publicly available, including but not limited to technical and commercial information concerning Your, or any of your parent company’s or subsidiaries” business, systems, processes, software and services, as the case may be;",
    },
    {
      type: "heading",
      content: "Use Policy",
    },
    {
      type: "paragraph",
      content:
        "“Fair Use Policy” means the limits placed on usage as described in this Agreement.",
    },
    {
      type: "heading",
      content: "Property Rights",
    },
    {
      type: "paragraph",
      content:
        "“Intellectual Property Rights” shall mean the copyright, including the moral and related rights, rights to use, musical works, literary works, designs, databases or any other copyright protected works, trade names, protected business identifiers, patents, utility models and trademarks, and all other industrial and intellectual property rights, in each case whether registered or unregistered, which currently subsist, or will subsist, now or in the future, in any part of the world;",
    },
    {
      type: "heading",
      content: "Mentions",
    },
    {
      type: "paragraph",
      content:
        "“Mentions” means the information, including links, posts, and excerpts, that has been made publicly available and obtained by Sociair on your behalf from the Supported Platforms, and data derived therefrom, including reports, summaries, graphs, and charts;",
    },
    {
      type: "heading",
      content: "Seat",
    },
    {
      type: "paragraph",
      content:
        "“Seat” means the right you’ve assigned to another Authorised User to access the Service on your behalf. Depending on your Plan, you may have to purchase additional add-ons to benefit from more Seats;",
    },
    {
      type: "heading",
      content: "Plan",
    },
    {
      type: "paragraph",
      content:
        "“Plan” shall mean one of the different subscription packages through which you can use the Service as further described on the Site;",
    },
    {
      type: "heading",
      content: "Service",
    },
    {
      type: "paragraph",
      content:
        "“Service” means services provided to you by Sociair based on the plan you have purchased;",
    },
    {
      type: "heading",
      content: "Site",
    },
    {
      type: "paragraph",
      content: "“Site” shall mean the website sociair.com",
    },
    {
      type: "heading",
      content: "Subscription Term",
    },
    {
      type: "paragraph",
      content:
        "“Subscription Term” shall mean the period of time for which subscription to the Service shall be made available by Sociair to You, subject to your adherence to the obligations undertaken by virtue of this Agreement;",
    },
    {
      type: "heading",
      content: "Supported Platforms",
    },
    {
      type: "paragraph",
      content:
        "“Supported Platform(s)” means the social networking site(s) currently supported by the Service",
    },
    {
      type: "heading",
      content: "Taxes",
    },
    {
      type: "paragraph",
      content:
        "“Taxes” means all taxes, assessments, charges, fees, and levies that may be levied or based upon the sale or license of goods and/or services, as the case may be, including all sales, use, goods and services, value added, and excise taxes, custom duties, and assessments together with any instalments with respect thereto, and any interest, fines, and penalties with respect thereto, imposed by any governmental authority (including federal, state, provincial, municipal, and foreign governmental authorities);",
    },
    {
      type: "heading",
      content: "Third Parties",
    },
    {
      type: "paragraph",
      content:
        "“Third Party/ies” shall mean any persons, whether legal or natural, which are neither you nor Sociair;",
    },
    {
      type: "heading",
      content: "Trial Period",
    },
    {
      type: "paragraph",
      content:
        "“Trial Period” shall mean free access provided to you by Sociair for a limited and established period of time, to the Service, which shall be granted at the sole discretion of Sociair, which access may be revoked by Sociair at any time without need of any prior notice.",
    },
    {
      type: "heading",
      content: "API Client",
    },
    {
      type: "paragraph",
      content:
        "By accessing services through our platform, user comply to be bound with service usage policy of respective Social Media. a. YouTube By using API Clients, Users agree to be bound by YouTube Terms of Service. For more information please visit : https://www.youtube.com/t/terms",
    },
    {
      type: "heading",
      content: "Collecting and Using Your Personal Data",
    },
    {
      type: "paragraph",
      content:
        "Collecting and Using Your Personal Data Types of Data Collected 1. Personal Data While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to: Email address First Name and Last Name Phone number Address, State, Province, ZIP/Postal code, City Usage Data 2. Usage Data Usage Data is collected automatically when using the Service. Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data. When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data. We may also collect information that Your browser sends whenever You visit our Service or when You access the Service by or through a mobile device. Information from Third-Party Social Media Services The Company allows You to create an account and log in to use the Service through the following Third-party Social Media Services: Google Facebook Instagram Twitter LinkedIn If You decide to register through or otherwise grant us access to a Third-Party Social Media Service, We may collect Personal data that is already associated with Your Third-Party Social Media Service's account, such as Your name, Your email address, Your activities or Your contact list associated with that account. You may also have the option of sharing additional information with the Company through Your Third-Party Social Media Service's account. If You choose to provide such information and Personal Data, during registration or otherwise, You are giving the Company permission to use, share, and store it in a manner consistent with this Privacy Policy. Information Collected while Using the Application While using Our Application, in order to provide features of Our Service, We may collect, with Your prior permission: Information from your Device's phone book (contacts list) We use this information to provide features of Our Service, to improve and customize Our Service. The information may be uploaded to the Company's servers and/or a Service Provider's server or it may be simply stored on Your device. You can enable or disable access to this information at any time, through Your Device settings. Tracking Technologies and Cookies We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information. Tracking technologies used are beacons, tags, and scripts to collect and track information and to improve and analyze Our Service. The technologies We use may include Cookies or Browser Cookies. A cookie is a small file placed on Your Device. You can instruct Your browser to refuse all Cookies or to indicate when a Cookie is being sent. However, if You do not accept Cookies, You may not be able to use some parts of our Service. Unless you have adjusted Your browser setting so that it will refuse Cookies, our Service may use Cookies. Web Beacons: Certain sections of our Service and our emails may contain small electronic files known as web beacons (also referred to as clear gifs, pixel tags, and single-pixel gifs) that permit the Company, for example, to count users who have visited those pages or opened an email and for other related website statistics (for example, recording the popularity of a certain section and verifying system and server integrity). Cookies can be 'Persistent' or 'Session Cookies. Persistent Cookies remain on Your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close Your web browser. You can learn more about cookies on TermsFeed website article. We use both Session and Persistent Cookies for the purposes set out below: Necessary / Essential Cookies Type: Session Cookies Administered by: Us Purpose: These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts. Without these Cookies, the services that You have asked for cannot be provided, and We only use these Cookies to provide You with those services. Cookies Policy / Notice Acceptance Cookies Type: Persistent Cookies Administered by: Us Purpose: These Cookies identify if users have accepted the use of cookies on the Website. Functionality Cookies Type: Persistent Cookies Administered by: Us Purpose: These Cookies allow us to remember choices You make when You use the Website, such as remembering your login details or language preference. The purpose of these Cookies is to provide You with a more personal experience and to avoid You having to re-enter your preferences every time You use the Website. For more information about the cookies we use and your choices regarding cookies, please visit our Cookies Policy or the Cookies section of our Privacy Policy. Use of Your Personal Data The Company may use Personal Data for the following purposes: 1. To provide and maintain our Service, including to monitor the usage of our Service. 2. To manage Your Account: to manage Your registration as a user of the Service. The Personal Data You provide can give You access to different functionalities of the Service that are available to You as a registered user. 3. For the performance of a contract: the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased or of any other contract with Us through the Service. To contact You: To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication, such as a mobile application's push notifications regarding updates or informative communications related to the functionalities, products or contracted services, including the security updates, when necessary or reasonable for their implementation. To provide You with news, special offers and general information about other goods, services and events which we offer that are similar to those that you have already purchased or enquired about unless You have opted not to receive such information. To manage Your requests: To attend and manage Your requests to Us. For business transfers: We may use Your information to evaluate or conduct a merger, divestiture, restructuring, reorganization, dissolution, or other sale or transfer of some or all of Our assets, whether as a going concern or as part of bankruptcy, liquidation, or similar proceeding, in which Personal Data held by Us about our Service users is among the assets transferred. For other purposes: We may use Your information for other purposes, such as data analysis, identifying usage trends, determining the effectiveness of our promotional campaigns and to evaluate and improve our Service, products, services, marketing and your experience. We may share Your personal information in the following situations: With Service Providers: We may share Your personal information with Service Providers to monitor and analyze the use of our Service, to contact You. For business transfers: We may share or transfer Your personal information in connection with, or during negotiations of, any merger, sale of Company assets, financing, or acquisition of all or a portion of Our business to another company. With Affiliates: We may share Your information with Our affiliates, in which case we will require those affiliates to honor this Privacy Policy. Affiliates include Our parent company and any other subsidiaries, joint venture partners or other companies that We control or that are under common control with Us. With business partners: We may share Your information with Our business partners to offer You certain products, services or promotions. With other users: when You share personal information or otherwise interact in the public areas with other users, such information may be viewed by all users and may be publicly distributed outside. If You interact with other users or register through a Third-Party Social Media Service, Your contacts on the Third-Party Social Media Service may see Your name, profile, pictures and description of Your activity. Similarly, other users will be able to view descriptions of Your activity, communicate with You and view Your profile. With Your consent: We may disclose Your personal information for any other purpose with Your consent. Retention of Your Personal Data The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations (for example, if we are required to retain your data to comply with applicable laws), resolve disputes, and enforce our legal agreements and policies. The Company will also retain Usage Data for internal analysis purposes. Usage Data is generally retained for a shorter period of time, except when this data is used to strengthen the security or to improve the functionality of Our Service, or We are legally obligated to retain this data for longer time periods. Transfer of Your Personal Data Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. It means that this information may be transferred to and maintained on computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ than those from Your jurisdiction. Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer. The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy and no transfer of Your Personal Data will take place to an organization or a country unless there are adequate controls in place including the security of Your data and other personal information. Delete Your Personal Data You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You. Our Service may give You the ability to delete certain information about You from within the Service. You may update, amend, or delete Your information at any time by signing in to Your Account, if you have one, and visiting the account settings section that allows you to manage Your personal information. You may also contact Us to request access to, correct, or delete any personal information that You have provided to Us. Please note, however, that We may need to retain certain information when we have a legal obligation or lawful basis to do so. Disclosure of Your Personal Data Business Transactions If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy. Law enforcement Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency). Other legal requirements The Company may disclose Your Personal Data in the good faith belief that such action is necessary to: Comply with a legal obligation Protect and defend the rights or property of the Company Prevent or investigate possible wrongdoing in connection with the Service Protect the personal safety of Users of the Service or the public Protect against legal liability Security of Your Personal Data The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security. Links to Other Websites Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit. We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services. Changes to this Privacy Policy We may update Our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the 'Last updated' date at the top of this Privacy Policy. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page. Contact Us If you have any questions about this Privacy Policy.",
    },
  ],
};
</script>
