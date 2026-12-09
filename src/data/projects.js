// Data proyek. Untuk menambah proyek, tambahkan objek baru di kategori yang sesuai.
// Opsional: isi `tech` (daftar teknologi) dan `details` ([{ heading, body }]) agar proyek
// mendapat bagian rincian di halaman proyeknya (/work/<slug>). Setiap proyek otomatis punya
// halaman itu; `buttons` (GitHub, Live Site, dll.) hanya ditampilkan di sana, bukan di kartu depan.
import anpr from "../assets/img/anpr.png";
import jurnal from "../assets/img/jurnal.png";
import textclass from "../assets/img/fraud.png";
import hitech from "../assets/img/hitech.png";
import hris from "../assets/img/hris.png";
import gosmile from "../assets/img/gosmile.png";
import catchquiz from "../assets/img/catch.png";
import warungajib from "../assets/img/warungajib.png";
import suar from "../assets/img/suar.jpeg";
import saras from "../assets/img/saras.jpg"
import booksify from "../assets/img/booksify.jpg"

export const projects = {
  "Mobile App": [
    {
      title: "SUAR",
      description:
        "An iOS application designed to help blind theater actors manage and revise their scripts using Apple VoiceOver.",
      image: suar,
      buttons: [],
      tech: ["Xcode", "Swift", "VoiceOver"],
      details: [
        {
          heading: "Things I Created",
          body: "An iOS application designed to help blind theater actors manage and revise their scripts using Apple VoiceOver. The goal was to reduce friction and make their practice process more accessible and independent.",
        },
        {
          heading: "How I Think",
          body: "I approached the project through research and iterative brainstorming. Initially, our research did not immediately reveal a clear problem to solve. However, through continuous discussions and iterations, we realized that improving the overall user experience was just as important as addressing individual pain points.",
        },
        {
          heading: "Technical Craft",
          body: "The application was designed around accessibility and voice-based interactions, using Apple VoiceOver to help actors navigate and manage their scripts.",
        },
        {
          heading: "My Impact",
          body: "SUAR helped make script management and practice more convenient by centralizing scripts in one application and enabling actors to interact with their scripts through voice-based accessibility features.",
        },
        {
          heading: "What Others Say",
          body: "Feedback highlighted the usefulness of the application and its potential to be adapted beyond theater, opening possibilities for other fields that could benefit from similar accessibility solutions.",
        },
        {
          heading: "How I Work With Others",
          body: "I believe meaningful products are built through collaboration. Throughout this project, I encouraged every team member to contribute ideas and participate in decisions. I wanted our progress to reflect collective agreement rather than depending on a single decision-maker.",
        },
        {
          heading: "Achievements & Learnings",
          body: "One of my biggest achievements was contributing to a solution that could make theater practice easier and more accessible. More importantly, this project taught me that meaningful innovation does not always come from solving an obvious problem, but sometimes from discovering opportunities to improve people's experiences.",
        },
      ],
    },
    {
      title: "Saras",
      description:
        "An iOS application designed to be a pregnant's women assistant",
      image: saras,
      buttons: [],
      tech: ["Xcode", "Swift", "HealthKit", "CoreML", "WidgetKit"],
      details: [
        {
          heading: "Things I Created",
          body: "SARAS is a pregnancy companion app designed to help expectant mothers monitor their health, receive notifications when unusual patterns are detected, and document their daily medical complaints. It also summarizes their health records and reported symptoms into structured information that can support doctor consultations.",
        },
        {
          heading: "How I Think",
          body: "I approached the development through research and direct conversations with obstetricians, midwives, and pregnant women to understand the challenges they face throughout pregnancy. These insights guided an iterative development process, allowing us to continuously improve and expand the health features based on real user needs rather than assumptions.",
        },
        {
          heading: "Technical Craft",
          body: "The application was designed to gather locally user data to maximize their need and keep their health privacy in their own devices. Beside that we using AI to notify user if there any unusual pattern in their health",
        },
        {
          heading: "My Impact",
          body: "SARAS helps organize everyday health information and reported symptoms into a structured summary that pregnant women can bring to medical consultations. This gives doctors additional context about a patient's daily condition and may help them better understand her concerns when determining appropriate care.",
        },
        {
          heading: "What Others Say",
          body: "The project received positive responses from people who recognized its potential to support pregnant women. Some expressed that SARAS could be a helpful companion throughout pregnancy, particularly in keeping track of health information and preparing for consultations.",
        },
        {
          heading: "How I Work With Others",
          body: "Throughout the challenge, I worked closely with my team under continuous mentor guidance. We regularly sought feedback to evaluate our progress, validate our direction, and ensure that every decision remained aligned with our research findings. By discussing ideas and maintaining a shared understanding, we could make informed decisions and stay focused on building a solution grounded in actual user needs.",
        },
      ],
    },
    {
      title: "Booksify",
      description:
        "iOS app that turns reading into a cinematic experience by adapting music to the story’s mood",
      image: booksify,
      buttons: [],
      tech: ["Xcode", "Swift", "MusicKit", "CoreML"],
      details: [
        {
          heading: "Things I Created",
          body: "Booksify is an app that make reading more immersive by adding background music based on the context of the story",
        },
        {
          heading: "How I Think",
          body: "I approached the development by combining what is entertainment that we usually consume everyday, which is music and reading. I tried to find an opportunity to combine them and create a better reading experience.",
        },
        {
          heading: "Technical Craft",
          body: "The app use integrated MusicKit that played music based on context of the story that classified by the CoreML",
        },
        {
          heading: "My Impact",
          body: "This app gave users a enjoyment and another realization that all people can enjoy reading in different ways and it does not have to be quiet and alone.",
        },
        {
          heading: "What Others Say",
          body: "A couple of people said that the app have a lot of potential and can be developed into another genre and another type of reading.",
        },
        {
          heading: "How I Work With Others",
          body: "Throughout the challenge, I worked by trustimg each other ideas, we try to develop some unique and unexpected ideas so we can brainstorm which one is possible with the time constrain.",
        },
      ],
    },
    {
      title: "Career Quiz",
      description: "Quiz App to help you find your career path, just answer the quick question let us decide the path. We use Kotlin for the Android version and Firebase as a database.",
      image: catchquiz,
      buttons: [{ text: "View Project", link: "https://github.com/frctlprdx/Psikotes-Quiz-Kotlin" }],
    },
    {
      title: "Warung Ajib",
      description: "Simple E-commerce apps with payment gateaway features using Midtrans to help small business sells their goods. I use Flutter for the mobile version, Node.JS for the backend, MySQL and Firebase for database.",
      image: warungajib,
      buttons: [
        { text: "GitHub", link: "https://github.com/frctlprdx/Simple-Menu-Order" },
      ],
    },
  ],
  "Machine Learning": [
    {
      title: "Publication",
      description: "Recognize the image using public dataset. In this project I use MTCNN to detect the faces, Inception ResNet to embed the faces, and SVM to classify the faces.",
      image: jurnal,
      buttons: [
        { text: "View Project on Github", link: "https://github.com/frctlprdx/Face-Detection" },
        { text: "Project Report", link: "https://drive.google.com/file/d/1zv6RenrPaG-RTCyp8POCSoQCn-jFHZTA/view?usp=drive_link" },
        { text: "Paper", link: "https://jurnal.polibatam.ac.id/index.php/JAIC/article/view/11016" },
      ],
    },
    {
      title: "Automatic Plate Number Recognition",
      description: "A model for Recognize Plate Number based on real dataset we got from Jakarta Roads. I use YOLO for recognize the vehicles, ESRGAN for super-resolution to fix the images, and easyOCR to read the plate",
      image: anpr,
      buttons: [{ text: "View Project on Github", link: "https://github.com/frctlprdx/Plate-Number-Recognition" }],
    },
    {
      title: "Text Classification",
      description: "Classified text between fraud or not,this is my team project, we got the data from kaggle and our personal messages. We use SMOTE to oversample imbalance data and use CNN to train model to recognize between fraud or not.",
      image: textclass,
      buttons: [
        { text: "View Project on Github", link: "https://github.com/frctlprdx/CNN-Text-Classification/tree/main" },
      ],
    },
  ],
  "Web Development": [
    {
      title: "Hitech 2025",
      description: "Website using React.JS for registration to Hi-Technology 2025 event.",
      image: hitech,
      buttons: [
        { text: "Live Site", link: "https://hitech.hmtiudinus.org/" },
      ],
    },
    {
      title: "Human Resources Information Systems",
      description: "Internship project at Sintech.co.id to migrate Human Resources Information System from native PHP to Laravel. I use Laravel, easyUI, and MySQL for this project.",
      image: hris,
      buttons: [
        { text: "GitHub", link: "https://github.com/user/web2" },
        { text: "Sintech", link: "https://sintech.co.id/" },
      ],
    },
    {
      title: "Go-Smile Marketplace",
      description: "Marketplace for Nogosaren Village to sell their dairy products",
      image: gosmile,
      buttons: [
        { text: "GitHub", link: "https://github.com/frctlprdx/marketplace" },
        { text: "Live Site", link: "https://gosmilenogosaren.hmtiudinus.org/" },
      ],
    },
  ],

};

export const slugify = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Mencari proyek berdasarkan slug beserta proyek sebelum/sesudahnya di kategori yang sama
// (berputar: setelah proyek terakhir kembali ke yang pertama). Mengembalikan null jika tidak ada.
export const findProject = (slug) => {
  for (const [category, items] of Object.entries(projects)) {
    const index = items.findIndex((p) => slugify(p.title) === slug);
    if (index === -1) continue;
    const neighbour = (offset) => {
      if (items.length < 2) return null;
      const p = items[(index + offset + items.length) % items.length];
      return { title: p.title, slug: slugify(p.title) };
    };
    return { ...items[index], category, number: index + 1, total: items.length, prev: neighbour(-1), next: neighbour(1) };
  }
  return null;
};
