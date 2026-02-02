
import React from 'react';
import { Building2, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import logo from '/logo.svg'
import bourder from '/logoBourder.svg'


function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-white p-1 rounded-full">
                <img src={logo} className="h-8 w-8 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold">Gaston Verde - Negocios Inmobiliarios</span>
              </div>
            </div>
            {/* <p className="text-gray-400 mb-4">
              Tu socio de confianza en bienes raíces en Concordia, Entre Ríos. 
              Más de 15 años ayudando a encontrar el hogar perfecto.
            </p> */}
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/verde.gaston/?ref=_xav_ig_profile_page_web#" className="text-gray-400 hover:text-green-700 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://www.instagram.com/verde.gaston/" className="text-gray-400 hover:text-green-700 transition-colors">
                <Instagram className="h-6 w-6" />
              </a>              
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Contacto</span>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-5 w-5 text-green-700" />
                <span>+54 9 3454 98-5888</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-5 w-5 text-green-700" />
                <span>gastonverdeinmobiliaria@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="h-5 w-5 text-green-700" />
                <span>Las Heras y Pellegrini, Concordia, Entre Ríos</span>
              </div>
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Horarios</span>
            <div className="space-y-2 text-gray-400">
              <p>Lunes a Viernes: 9:00 - 15:00</p>
              {/* <p>Sábados: 9:00 - 15:00</p> */}
              <p>Sábados y domingos: Cerrado</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Gaston Verde - Negocios Inmobiliarios. Todos los derechos reservados.</p>
          <p className="text-gray-400 text-l">
            Diseñado por <img src={bourder} alt='Logo Bourder Web' className='w-6 h-6 inline rounded-md' /> <a href='https://bourderweb.com.ar/'> Bourder Web</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
