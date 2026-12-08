// Data proyek. Untuk menambah proyek, tambahkan objek baru di kategori yang sesuai.
import anpr from "../assets/img/anpr.png";
import jurnal from "../assets/img/jurnal.png";
import textclass from "../assets/img/fraud.png";
import hitech from "../assets/img/hitech.png";
import hris from "../assets/img/hris.png";
import gosmile from "../assets/img/gosmile.png";
import catchquiz from "../assets/img/catch.png";
import warungajib from "../assets/img/warungajib.png";

export const projects = {
  "Mobile App": [
    {
      title: "Career Quiz",
      description: "Quiz App to help you find your career path, just answer the quick question let us decide the path. We use Kotlin for the Android version and Firebase as a database.",
      image:catchquiz,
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
