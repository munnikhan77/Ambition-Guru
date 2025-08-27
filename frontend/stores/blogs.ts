import { defineStore } from "pinia";
import { ref } from "vue";

// Import blog images
import blog1 from "@/assets/img/blogs/blog1.jpg";
import blog2 from "@/assets/img/blogs/blog2.jpg";
import blog3 from "@/assets/img/blogs/blog3.jpg";
import blog4 from "@/assets/img/blogs/blog4.jpg";
import blog5 from "@/assets/img/blogs/blog5.jpg";
import blog6 from "@/assets/img/blogs/blog6.jpg";

export const useBlogsStore = defineStore("blogs", () => {
  // Helper function to format date and time
  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString);

    const optionsDate = { year: "numeric", month: "long", day: "2-digit" };
    const formattedDate = date.toLocaleDateString("en-US", optionsDate as any);

    const optionsTime = { hour: "2-digit", minute: "2-digit", hour12: true };
    const formattedTime = date.toLocaleTimeString("en-US", optionsTime as any);

    return {
      date: formattedDate,
      time: formattedTime,
    };
  };
  const blogs = ref([
    {
      id: 1,
      date: formatDateTime(new Date().toISOString()).date,
      time: formatDateTime(new Date().toISOString()).time,
      imageSrc: blog1,
      heading:
        "Missed Numbers, Missed Sales :The Hidden Cost of Not Tracking Leads Properly",
      title: "Missed",
      highlight: "Numbers",
      titleSuffix: "Missed ",
      highlightSuffix: "Sales",
      titleSuffix2: ": The Hidden Cost of Not Tracking Leads Properly",
      shortDescription:
        "Spending $100 on a Meta ad campaign for your product and getting 1,000 messages will definitely make you overjoyed. Imagine converting those leads into paying customers and making a solid profit.",
      detail: `
        <div class="container mx-auto px-4 py-8">
    <div class="mb-12">
      <h1 class="text-3xl font-bold mb-4">Missed Numbers, Missed Sales: The Hidden Cost of Not Tracking Leads Properly</h1>
      <p class="text-lg mb-4">
        Spending $100 on a Meta ad campaign for your product and getting 1,000 messages will definitely make you overjoyed.
        Imagine converting those leads into paying customers and making a solid profit. But here’s the reality check.
      </p>
      <p class="text-lg mb-4">
        You find yourself <strong class="text-black-500">switching back and forth</strong> between your personal Instagram and your business Instagram just to keep up with replies.
        You open Facebook Business Suite, scroll endlessly to see whom you’ve missed, whom you’ve replied to, and whom you need to follow up with.
        Then comes the <strong class="text-black-500">same repetitive questions:</strong> “Price please?”, “Delivery k garna milcha?”, “K garera order dine?”
      </p>
      <p class="text-lg mb-4">
        You ask for phone numbers, jot them down on Excel, try to schedule a call. And after all that hassle—guess what?
      </p>
      <ul class="list-disc list-inside text-lg mb-4">
        <li>Some messages slipped through unanswered.</li>
        <li>A complaint went unnoticed.</li>
        <li>A hot lead’s message dropped to the bottom of your inbox.</li>
        <li>The Excel sheet you gave your employee? The numbers are wrong, names are mismatched, and one order has the wrong product listed.</li>
      </ul>
      <p class="text-lg mb-4">Pfff. There goes your lead and your sales, straight down the drain.</p>
      <p class="text-lg">
        Now that the prospect customer unfollows you. Maybe even leaves a 1-star review, warning others that you’re unresponsive.
        And just like that, all your ad spend, time, and energy go to waste.
      </p>
    </div>

    <hr class="border-t-2 border-gray-300 my-12" />

    <div class="mb-12">
      <h2 class="text-2xl font-bold mb-4">The Hidden Cost of Chaos</h2>
      <p class="text-lg">
        For SMEs, this is more than just a missed order. It’s a loss of trust, wasted ad money, and a damaged reputation.
        Social media selling is exciting, but without proper lead tracking, it quickly turns into chaos. And chaos costs money.
      </p>
    </div>

    <hr class="border-t-2 border-gray-300 my-12" />

    <div class="mb-12">
      <h2 class="text-2xl font-bold mb-4">How Sociair Helps SMEs Fix This</h2>
      <p class="text-lg mb-4">
        This is where Sociair steps in. Built especially for social media entrepreneurs and SMEs, Sociair makes sure your leads don’t slip through the cracks.
      </p>
      <h3 class="text-xl font-semibold mb-2">Here’s how:</h3>
      <ul class="space-y-6">
        <li>
          <h4 class="text-lg font-bold">Automatic Lead Capture</h4>
          <p>
            – Sociair pulls customer names, phone numbers, and order details directly from comments and messages.
            No more manual copy-paste, no more messy Excel sheets.
          </p>
        </li>
        <li>
          <h4 class="text-lg font-bold">Unified Inbox</h4>
          <p>
            – All your DMs from Facebook, Instagram, and more come into one single place. Easy to track, easy to reply, and no chance of missing anyone.
          </p>
        </li>
        <li>
          <h4 class="text-lg font-bold">AI-Powered Auto-Replies</h4>
          <p>
            – Instead of answering “Price please?” 500 times a day, let AI handle repetitive queries instantly, so you can focus on serious buyers.
          </p>
        </li>
        <li>
          <h4 class="text-lg font-bold">Seamless Order to Delivery Flow</h4>
          <p>
            – Orders don’t just sit in your inbox. With Sociair, they flow directly to delivery partners like Pathao, NCM, and Upaya. Smooth, automatic, and error-free.
          </p>
        </li>
        <li>
          <h4 class="text-lg font-bold">Easy Reporting & Excel Export</h4>
          <p>
            – Want to track performance? Download all your customer data neatly in Excel, without spending hours on data entry.
          </p>
        </li>
      </ul>
    </div>

    <hr class="border-t-2 border-gray-300 my-12" />

    <div>
      <h2 class="text-2xl font-bold mb-4">Why This Matters for Small Businesses?</h2>
      <p class="text-lg mb-4">
        For an SME, every lead is precious. Losing even 10% of your ad-generated leads can mean thousands in lost sales every month.
        Sociair ensures:
      </p>
      <ul class="list-disc list-inside text-lg mb-4">
        <li>You never lose a lead.</li>
        <li>You respond faster than your competitors.</li>
        <li>You look professional and trustworthy to customers.</li>
      </ul>
      <p class="text-lg">
        At the end of the day, customers don’t just buy products, they buy experiences.
        Quick replies, accurate details, smooth delivery, that’s what makes them return and recommend you.
      </p>
    </div>
  </div>
      `,
    },
    {
      id: 2,
      date: formatDateTime(new Date().toISOString()).date,
      time: formatDateTime(new Date().toISOString()).time,
      imageSrc: blog2,
      heading:
        "Why SMEs in Nepal Should Use Sociair for Social Media and Order Handling",
      title: "Why",
      highlight: "SMEs",
      titleSuffix: "in Nepal Should Use ",
      highlightSuffix: "Sociair",
      titleSuffix2: "for Social Media and Order Handling?",
      shortDescription:
        "For Nepalese SMEs, social media isn’t just a marketing channel it’s the backbone of daily business operations. From Instagram boutiques to home-based stores, entrepreneurs are discovering that managing sales, customer queries, and social media content simultaneously is often overwhelming.",
      detail: `
        <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">Why SMEs in Nepal Should Use Sociair for Social Media and Order Handling</h1>

    <p class="text-lg mb-6">
      For Nepalese SMEs, social media isn't just a marketing channel it's the backbone of daily business operations.
      From Instagram boutiques to home-based stores, entrepreneurs are discovering that managing sales, customer queries,
      and social media content simultaneously is often overwhelming.
    </p>

    <p class="text-lg mb-12">
      Enter <strong class="font-semibold">Sociair</strong>, a platform designed to simplify business operations and help small businesses scale efficiently.
    </p>

    <div class="space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-2">Centralized Communication</h2>
        <p class="text-lg">
          Instead of juggling multiple apps and platforms, Sociair brings all customer interactions into a single,
          easy-to-use dashboard. Sellers can track messages, comments, and inquiries without the risk of missing potential orders.
        </p>
      </div>

      <div>
        <h2 class="text-2xl font-bold mb-2">Smarter Order Management</h2>
        <p class="text-lg">
          Gone are the days of manually noting down orders or coordinating deliveries via phone calls. Sociair
          automatically records orders, integrates with delivery services, and ensures payment collection is seamless
          helping sellers save time and reduce errors.
        </p>
      </div>

      <div>
        <h2 class="text-2xl font-bold mb-2">Intelligent Automation</h2>
        <p class="text-lg">
          With built-in AI capabilities, Sociair can respond to customer messages instantly, freeing up business
          owners to focus on growth strategies rather than repetitive tasks.
        </p>
      </div>

      <div>
        <h2 class="text-2xl font-bold mb-2">Multi-Platform Posting</h2>
        <p class="text-lg">
          Consistency is key in digital marketing. Sociair allows SMEs to post across Instagram, Facebook, TikTok,
          WhatsApp, and LinkedIn simultaneously maximizing reach without extra effort.
        </p>
      </div>

      <div>
        <h2 class="text-2xl font-bold mb-2">Data-Driven Insights</h2>
        <p class="text-lg">
          Beyond automation, Sociair provides analytics and reporting that help sellers understand their audience,
          track sales trends, and make smarter business decisions.
        </p>
      </div>
    </div>

    <div class="mt-12">
      <h2 class="text-2xl font-bold mb-2">Conclusion:</h2>
      <p class="text-lg">
        For Nepali SMEs looking to grow in a competitive digital landscape, Sociair is more than just a tool it's a
        business partner. By centralizing operations, automating repetitive tasks, and offering actionable insights,
        it empowers small businesses to scale efficiently and serve customers better.
      </p>
    </div>
  </div>
      `,
    },
    {
      id: 3,
      date: formatDateTime(new Date().toISOString()).date,
      time: formatDateTime(new Date().toISOString()).time,
      imageSrc: blog3,
      heading:
        "How Sociair Helps Small Businesses in Nepal Manage Social Media, Customer Orders, Engagement, and Order Tracking",
      title: "How",
      highlight: "Sociair",
      titleSuffix: "Helps Small",
      highlightSuffix: "Businesses",
      titleSuffix2:
        "in Nepal Manage Social Media, Customer Orders, Engagement, and Order Tracking",
      shortDescription:
        "Small businesses in Nepal often face challenges when managing different parts of their operations. From handling social media accounts to tracking customer orders and engagement, doing all this manually can take a lot of time and cause mistakes. Sociair simplifies these tasks and helps businesses run smoothly.",
      detail: `  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">How Sociair Helps Small Businesses in Nepal Manage Social Media, Customer Orders, Engagement, and Order Tracking</h1>

    <p class="text-lg mb-8">
      Small businesses in Nepal often face challenges when managing different parts of their operations. From handling
      social media accounts to tracking customer orders and engagement, doing all this manually can take a lot of time
      and cause mistakes. Sociair simplifies these tasks and helps businesses run smoothly.
    </p>

    <div class="space-y-8">
      <div>
        <h2 class="text-2xl font-bold mb-2">Managing Social Media</h2>
        <p class="text-lg">
          Social media is important for business visibility. Sociair lets small business owners manage multiple
          platforms like Facebook and Instagram from a single dashboard. You can schedule posts, track audience activity,
          and reply to customer comments without switching between apps. This saves time and keeps communication consistent.
        </p>
      </div>

      <div>
        <h2 class="text-2xl font-bold mb-2">Managing Customer Orders</h2>
        <p class="text-lg">
          Keeping track of orders and stock can be difficult. Sociair helps businesses follow customer orders,
          update stock in real time, and maintain accurate records. This reduces mistakes, speeds up delivery,
          and improves customer satisfaction.
        </p>
      </div>

      <div>
        <h2 class="text-2xl font-bold mb-2">Improving Customer Engagement</h2>
        <p class="text-lg">
          Strong engagement with customers helps a business grow. Sociair provides tools to track interactions,
          reply to questions, and understand customer behavior. Businesses can use this information to communicate
          better and build stronger relationships.
        </p>
      </div>

      <div>
        <h2 class="text-2xl font-bold mb-2">Automating Daily Tasks</h2>
        <p class="text-lg">
          Sociair can automate tasks like sending notifications, reminders, or bulk messages. This reduces manual
          work and lets business owners focus on growing their business instead of daily routines.
        </p>
      </div>

      <div>
        <h2 class="text-2xl font-bold mb-2">You Don’t Need Many Employees</h2>
        <p class="text-lg">
          Running a small business may seem like it requires a large team for social media, orders, and customer
          engagement. With Sociair, a small team or even one person can handle messages, orders, posts, and
          customer interactions from one dashboard. This saves time, reduces work, and makes management simple.
        </p>
      </div>

      <div>
        <h2 class="text-2xl font-bold mb-2">Get More Done in Less Time</h2>
        <p class="text-lg">
          Sociair combines messaging, order tracking, and posting in one place. Business owners can respond to
          customers quickly, process orders fast, and track products without hiring extra staff. Everything can
          be managed from a single dashboard.
        </p>
      </div>
      
      <hr class="border-t-2 border-gray-300 my-8" />
      
      <div>
        <h2 class="text-2xl font-bold mb-2">Deliver Products Directly to Customers</h2>
        <p class="text-lg">
          Small businesses often struggle with delivery. Sociair allows products to reach customers directly without
          delays. You can track orders, manage deliveries, and check stock in real time. This speeds up delivery and
          keeps customers happy.
        </p>
      </div>

      <div>
        <h2 class="text-2xl font-bold mb-2">Manage Many Messages at Once</h2>
        <p class="text-lg">
          Businesses often receive messages from customers on multiple platforms. Managing them individually takes
          time and can lead to missed replies. Sociair combines messages and comments from Facebook, Instagram, Tiktok, and
          WhatsApp into one inbox. This lets owners reply quickly, capture leads automatically, and track all
          interactions in one place. Managing messages in bulk saves time, reduces errors, and ensures faster responses.
        </p>
      </div>

      <div>
        <h2 class="text-2xl font-bold mb-2">Contact Your Customers Directly with Sociair</h2>
        <p class="text-lg">
          Sociair allows small business owners to reach their customers directly. You can call or message customers
          from the platform without searching for their contact details manually. This makes communication faster,
          reduces mistakes, and ensures every customer is attended to quickly. By contacting customers directly,
          businesses can improve relationships, provide updates about orders,
        </p>
      </div>
    </div>

    <div class="mt-8">
      <p class="text-lg">
        Managing social media, customer orders, and engagement can be challenging for small businesses in Nepal.
        Sociair brings all these tasks together, automates routine work, and helps business owners make better
        decisions. Using Sociair, small businesses can save time, satisfy customers, and focus on growing successfully.
      </p>
    </div>
  </div>`,
    },
    {
      id: 4,
      date: formatDateTime(new Date().toISOString()).date,
      time: formatDateTime(new Date().toISOString()).time,
      imageSrc: blog4,
      heading: "From Order to Reply, Manage Everything Faster",
      title: "From",
      highlight: "Order",
      titleSuffix: "to",
      highlightSuffix: "  Reply",
      titleSuffix2: "Manage Everything Faster",
      shortDescription:
        "Managing customer orders and messages is one of the hardest parts of running a small business. When orders come in through multiple social media platforms, it’s easy to miss a message or forget to confirm an order. Missed messages can lead to unhappy customers, delayed deliveries, and lost sales.",
      detail: `<div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">From Order to Reply, Manage Everything Faster</h1>

    <p class="text-lg mb-4">
      Managing customer orders and messages is one of the hardest parts of running a small business. When orders come in
      through multiple social media platforms, it’s easy to miss a message or forget to confirm an order. Missed messages
      can lead to unhappy customers, delayed deliveries, and lost sales.
    </p>

    <p class="text-lg mb-4">
      Imagine Patan Bakery, a small home-based bakery in Lalitpur. The owner, Anjali, used to constantly check Facebook,
      Instagram, and WhatsApp for orders. On busy mornings, she would sometimes miss a customer message or forget to
      confirm a delivery time. This caused frustration for both Anjali and her customers, and a few orders were even lost.
    </p>

    <p class="text-lg mb-4">
      With Sociair all messages and orders now appear in one dashboard, whether they come from Facebook, Instagram,
      TikTok, or WhatsApp. Anjali can see everything in one place, making it easy to respond quickly, confirm orders,
      and follow up without missing anything.
    </p>

    <p class="text-lg mb-4">
      The platform also automatically captures key customer information, like names and phone numbers. Anjali no longer
      has to manually write down order details or copy them into spreadsheets. Everything is organized, which reduces
      mistakes and saves her time.
    </p>

    <p class="text-lg mb-4">
      With Sociair, small businesses in Nepal can manage orders efficiently, reply faster, and keep customers informed.
      Even if you’re running your business alone or with a small team, handling messages and orders becomes smooth and
      stress free.
    </p>

    <p class="text-lg mb-8">
      For Patan Bakery, using Sociair meant fewer mistakes, faster responses, and happier customers. Anjali could finally
      focus on baking delicious pastries and growing her business instead of juggling multiple apps and manually tracking orders.
    </p>

    <p class="text-lg">
      If keeping up with messages and orders feels overwhelming, try Sociair’s free plan and see how much easier running
      your business can be while keeping your customers happy.
    </p>
  </div>`,
    },
    {
      id: 5,
      date: formatDateTime(new Date().toISOString()).date,
      time: formatDateTime(new Date().toISOString()).time,
      imageSrc: blog5,
      heading: "Boost Productivity and Save Time by Automating Manual Work",
      title: "Boost",
      highlight: "Productivity",
      titleSuffix: "and Save Time by Automating Manual Work",
      shortDescription:
        "Running a small business often means repeating the same tasks day after day. Updating orders, replying to customer messages, and tracking stock can easily consume most of your time.",
      detail: `<div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">Boost Productivity and Save Time by Automating Manual Work</h1>

    <p class="text-lg mb-4">
      Running a small business often means repeating the same tasks day after day. Updating orders, replying to customer
      messages, and tracking stock can easily consume most of your time. While these tasks are important, they also slow
      you down and take your focus away from growing the business.
    </p>

    <p class="text-lg mb-4">
      Many shop owners in Nepal find themselves spending hours entering orders from Instagram, Facebook, TikTok, or WhatsApp
      into spreadsheets, contacting delivery partners one by one, and sending confirmations manually. By the time these
      tasks are done, there's little energy left for designing new products, thinking about promotions, or engaging with
      customers.
    </p>

    <p class="text-lg mb-4">
      Automation changes that. Orders from social media can be recorded instantly and sent directly to delivery partners.
      Customer details like names and phone numbers are captured automatically. Bulk updates and notifications can be
      sent in minutes instead of hours.
    </p>

    <p class="text-lg mb-4">
      The impact is huge: tasks that once took hours shrink to minutes, errors are reduced, and operations run more smoothly.
      Business owners can focus on creativity, sales, and customer relationships instead of drowning in administrative work.
      They don't need to hire extra staff to handle repetitive tasks, and the day-to-day workload feels lighter.
    </p>

    <p class="text-lg mb-4">
      Automation tools also make it possible for small businesses to create an online storefront without technical skills,
      allowing them to showcase products and attract buyers more easily. For small businesses and solo entrepreneurs in Nepal,
      this is proving to be a real game changer.
    </p>

    <p class="text-lg">
      Automating repetitive work lets businesses work smarter, not harder—resulting in more creativity, happier customers,
      and smoother operations even during the busiest seasons.
    </p>
  </div>`,
    },
    {
      id: 6,
      date: formatDateTime(new Date().toISOString()).date,
      time: formatDateTime(new Date().toISOString()).time,
      imageSrc: blog6,
      heading:
        "Struggling to Manage Social Media on Multiple Platforms? For Rajesh, Sociair Makes It Easy",
      title:
        "Struggling to Manage Social Media on Multiple Platforms? For Rajesh, ",
      highlight: "Sociair",
      titleSuffix: " Makes It ",
      highlightSuffix: " Easy",
      shortDescription:
        "Small businesses in Nepal often face challenges when managing different parts of their operations. From handling social media accounts to tracking customer orders and engagement, doing all this manually can take a lot of time and cause mistakes. Sociair simplifies these tasks and helps businesses run smoothly.",
      detail: `  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">Struggling to Manage Social Media on Multiple Platforms? For Rajesh, Sociair Makes It Easy</h1>

    <p class="text-lg mb-4">
      Running a small business is hard, and managing messages from Instagram, Facebook, TikTok, and WhatsApp at the same
      time can feel like a full-time job. That was exactly the challenge for Kathmandu Tea House, a cozy café that recently
      started selling packaged teas online.
    </p>

    <p class="text-lg mb-4">
      Before using Sociair, the owner, Rajesh, spent hours every day managing apps. On one busy Saturday morning, he saw
      three Instagram messages, five Facebook comments, and a WhatsApp inquiry all waiting, while a customer called asking
      if their tea order was ready. Orders got delayed, customers grew frustrated, and Rajesh felt exhausted. Even posting
      updates and promotions on each platform separately ate up hours of his day, leaving little time for creating new tea
      blends or running the café.
    </p>

    <p class="text-lg mb-4">
      Then Rajesh discovered Sociair. All messages and comments now appear in a single dashboard. He can reply to Instagram
      DMs, Facebook messages, and WhatsApp chats without switching apps. Scheduling posts is simple, so his audience stays
      engaged without logging into every platform individually. What used to take an hour hopping between apps now takes
      just ten minutes.
    </p>

    <p class="text-lg mb-4">
      Sociair also automatically captures key customer information like names and phone numbers. Rajesh no longer needs to
      write down orders or enter them into spreadsheets. Everything is organized, mistakes are reduced, and customers
      get quick, accurate responses.
    </p>

    <p class="text-lg mb-4">
      For small businesses in Nepal, these problems are common: juggling multiple apps, delayed replies, missed orders,
      and inconsistent online presence. Sociair solves all of them by centralizing social media management, automating
      order tracking, and keeping customer information organized.
    </p>

    <p class="text-lg mb-8">
      Now, instead of worrying about missed messages or delayed orders, Rajesh spends his time creating new tea blends,
      connecting with customers, and growing his brand. Tasks that used to take hours are done in minutes, and running
      the café feels manageable again.
    </p>

    <p class="text-lg">
      If managing social media feels overwhelming, try Sociair’s free plan. It helps small businesses in Nepal stay on
      top of orders, respond faster, and maintain a consistent online presence—all without extra staff or long hours of stress.
    </p>
  </div>`,
    },
  ]);

  // getter
  const getBlogById = (id: number) => blogs.value.find((b) => b.id === id);

  return {
    blogs,
    getBlogById,
  };
});
