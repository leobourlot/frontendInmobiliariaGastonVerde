
// import React from 'react';
// import { motion } from 'framer-motion';
// import { MessageCircle } from 'lucide-react';
// import { useToast } from '@/components/ui/use-toast';

// function WhatsAppButton() {
//   const { toast } = useToast();

//   const handleClick = () => {
//     toast({
//       title: "WhatsApp",
//       description: "Función no disponible todavía",
//     });
//   };

//   return (
//     <motion.button
//       initial={{ scale: 0 }}
//       animate={{ scale: 1 }}
//       transition={{ duration: 0.3, delay: 0.5 }}
//       whileHover={{ scale: 1.1 }}
//       whileTap={{ scale: 0.9 }}
//       onClick={handleClick}
//       className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl z-50 transition-all duration-300"
//       aria-label="Contactar por WhatsApp"
//     >
//       <MessageCircle className="h-8 w-8" />
//       <motion.div
//         className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold"
//         animate={{ scale: [1, 1.2, 1] }}
//         transition={{ duration: 2, repeat: Infinity }}
//       >
//         1
//       </motion.div>
//     </motion.button>
//   );
// }

// export default WhatsAppButton;


import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const phone = import.meta.env.VITE_PHONE;
  const msg = 'Hola, quiero consultar...';
  const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-700 text-white p-4 rounded-full shadow-lg hover:bg-green-800 transition-colors z-50 flex items-center gap-2"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  );
};

export default WhatsAppButton;