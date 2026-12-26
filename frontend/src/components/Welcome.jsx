import { motion } from "framer-motion";

import {
  HeartPulse,
  Activity,
  TestTube,
  Droplet,
  BookOpen,
  ArrowUpRight
} from "lucide-react";

import translations from "../utils/translations";

const content = {
  en: {
    description: "Explore kidney health with evidence-based guidance.",
    topics: [
      ["CKD Basics", "What is chronic kidney disease?"],
      ["Risk Factors", "What are the risk factors of CKD?"],
      ["Kidney Tests", "How is kidney function tested?"],
      ["Dialysis", "What is dialysis?"]
    ]
  },

  te: {
    description: "మూత్రపిండాల ఆరోగ్యం గురించి తెలుసుకోండి.",
    topics: [
      ["పరిచయం", "దీర్ఘకాలిక మూత్రపిండ వ్యాధి అంటే ఏమిటి?"],
      ["ప్రమాద కారకాలు", "మూత్రపిండ వ్యాధికి ప్రమాద కారకాలు ఏమిటి?"],
      ["పరీక్షలు", "మూత్రపిండాల పనితీరును ఎలా పరీక్షిస్తారు?"],
      ["డయాలసిస్", "డయాలసిస్ అంటే ఏమిటి?"]
    ]
  },

  hi: {
    description: "किडनी के स्वास्थ्य के बारे में जानें।",
    topics: [
      ["परिचय", "क्रोनिक किडनी रोग क्या है?"],
      ["जोखिम", "किडनी रोग के जोखिम कारक क्या हैं?"],
      ["जाँच", "किडनी की कार्यक्षमता कैसे जाँचते हैं?"],
      ["डायलिसिस", "डायलिसिस क्या है?"]
    ]
  },

  kn: {
    description: "ಮೂತ್ರಪಿಂಡದ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
    topics: [
      ["ಪರಿಚಯ", "ದೀರ್ಘಕಾಲದ ಮೂತ್ರಪಿಂಡದ ಕಾಯಿಲೆ ಎಂದರೇನು?"],
      ["ಅಪಾಯಗಳು", "ಮೂತ್ರಪಿಂಡದ ಕಾಯಿಲೆಯ ಅಪಾಯದ ಅಂಶಗಳು ಯಾವುವು?"],
      ["ಪರೀಕ್ಷೆಗಳು", "ಮೂತ್ರಪಿಂಡದ ಕಾರ್ಯವನ್ನು ಹೇಗೆ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ?"],
      ["ಡಯಾಲಿಸಿಸ್", "ಡಯಾಲಿಸಿಸ್ ಎಂದರೇನು?"]
    ]
  }
};

const icons = [BookOpen, Activity, TestTube, Droplet];

const colors = ["green", "orange", "blue", "purple"];

function Welcome({ language, setQuestion }) {
  const data = content[language];

  return (
    <motion.div
      className="advanced-welcome"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="welcome-icon">
        <HeartPulse size={52} />
      </div>

      <h1>{translations[language].welcome}</h1>

      <p>{data.description}</p>

      <div className="suggestion-grid">
        {data.topics.map(([title, question], index) => {
          const Icon = icons[index];

          return (
            <motion.button
              key={index}
              className="suggestion-card"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setQuestion(question)}
            >
              <div className={`topic-icon ${colors[index]}`}>
                <Icon size={24} />
              </div>

              <div className="topic-content">
                <h3>{title}</h3>
                <p>{question}</p>
              </div>

              <ArrowUpRight
                size={18}
                className="topic-arrow"
              />
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

export default Welcome;