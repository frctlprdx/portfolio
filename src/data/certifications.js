import img1 from "../assets/img/img1.jpg";
import img2 from "../assets/img/img2.jpg";
import img3 from "../assets/img/img3.jpg";
import genai from "../assets/img/genai.jpg";
import python from "../assets/img/python.jpg";
import img4 from "../assets/img/img4.jpg";
import img5 from "../assets/img/img5.jpg";
import img6 from "../assets/img/img6.jpg";
import itc2025 from "../assets/img/itc2025.jpg";

// `visible`: jumlah entri yang langsung tampil; sisanya muncul lewat tombol Read More.
export const certificationGroups = [
  {
    title: "Certification Of Competence",
    visible: 3,
    items: [
      {
        title: "Master Laravel 11 & PHP: From Beginner to Advanced from Udemy",
        description:
          "This Course Help me to understand Laravel in general, building web with Model, View, Controller, using routes and etc. This also help me to get my internship opportunity in Sintech.com",
        image: img1,
      },
      {
        title: "iOS & Swift - The Complete iOS App Development Bootcamp from Udemy",
        description:
          "Learning programming in iOS using swift and many more tools such as SwiftUI, cocoapods, sqlite, Realm, CoreData, Firebase, Core ML, and many more.",
        image: img2,
      },
      {
        title: "Complete Machine Learning & Data Science Bootcamp 2023 from Udemy",
        description:
          "In this course I learn a lot about Python as basic programming language and how to use it in Machine Learning Project, this course also help me to build a couple of Machine Learning Project such as fraud classification, face recognition, Plate Number Recognition and many more.",
        image: img3,
      },
      {
        title: "Complete Generative AI Course With Langchain and Huggingface from Udemy",
        description:
          "In this course I learn about Generative AI, learn how to make chatbot with API from ChatGPT, Langchain, and Hugging Face.",
        image: genai,
      },
      {
        title: "Learn Python Programming Masterclass from Udemy",
        description:
          "In this course I learn all about Python, it helps me understand the elementary things about programming especially using Python and after I complete this course I can learn easier in another language because I already know the concept.",
        image: python,
      },
    ],
  },
  {
    title: "Organization Certification",
    visible: 3,
    items: [
      {
        title: "Committee in Hi-Technology 2024",
        description:
          "Arrange the concept of the competition, check all the requirements to make sure the competition runs well, ensure the judges can evaluate the participants, and ask participants after their presentation.",
        image: img4,
      },
      {
        title: "Committee in ITC 2024",
        description:
          "As a competition committee member at ITC (Information Technology Competition), I'm responsible for organizing and managing various aspects of the competition. I planned the competition structure, set up rules and evaluation criteria, and coordinated with the panel of judges to ensure a fair and smooth judging process.",
        image: img5,
      },
      {
        title: "Committee in SEMNASTI 2024",
        description:
          "As a logistics committee member for SEMNASTI, I'm responsible for managing and ensuring the availability of all necessary equipment and materials for the event. My role involved coordinating the procurement, preparation, and setup of items such as stage arrangements, seating, sound systems, projectors, banners, and other essential supplies. During the seminar, I monitored and maintained the equipment, quickly addressing any technical or logistical issues that arose. After the event, I was responsible for organizing the dismantling and storage of materials, ensuring that everything was returned properly.",
        image: img6,
      },
      {
        title: "Committee in ITC 2025",
        description:
          "It is my second chance as a competition committee member at ITC (Information Technology Competition). My team fixed a couple of problems that happened last time, made the competition more scheduled, and more organized.",
        image: itc2025,
      },
    ],
  },
];
