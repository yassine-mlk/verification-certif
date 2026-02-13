import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Search, AlertCircle, Award, CheckCircle, FileText } from 'lucide-react';
import { supabase } from './lib/supabase';
import type { Certification } from './lib/supabase';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { content } from './lib/content';

type Language = 'fr' | 'ar';

export default function App() {
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem('lang') as Language) || 'fr');
  const [cin, setCin] = useState('');
  const [fullName, setFullName] = useState('');
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);

  useEffect(() => {
    document.title = content[lang].verify.brand;
  }, [lang]);

  const handleVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cin.trim()) return;

    setIsSearching(true);
    try {
      const { data, error } = await supabase
        .from('certifications')
        .select('*')
        .eq('cin', cin.trim())
        .ilike('full_name', `%${fullName.trim()}%`)
        .order('issue_date', { ascending: false });

      if (error) throw error;
      setCertifications(data || []);
    } catch (error) {
      console.error('Error fetching certifications:', error);
      setCertifications([]);
    } finally {
      setIsSearching(false);
      setSearchPerformed(true);
    }
  };

  const renderCertificationResults = () => {
    if (!searchPerformed) return null;

    if (certifications.length === 0) {
      return (
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
            <AlertCircle className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {lang === 'fr' ? 'Aucune certification trouvée' : 'لم يتم العثور على أي شهادة'}
          </h3>
          <p className="text-gray-500">
            {lang === 'fr' 
              ? 'Aucune certification n\'a été trouvée pour ce numéro CIN.' 
              : 'لم يتم العثور على أي شهادة لهذا الرقم الوطني.'}
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-4">
                      <Award className="h-6 w-6 text-blue-600 mr-2" />
                      <h3 className="text-xl font-semibold text-gray-900">
                        {cert.formation_name}
                      </h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">
                          {lang === 'fr' ? 'Numéro de certification' : 'رقم الشهادة'}
                        </p>
                        <p className="font-medium text-gray-900">{cert.certification_number}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">
                          {lang === 'fr' ? 'Date d\'émission' : 'تاريخ الإصدار'}
                        </p>
                        <p className="font-medium text-gray-900">
                          {format(new Date(cert.issue_date), 'dd MMMM yyyy', { locale: fr })}
                        </p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-sm text-gray-500">
                          {lang === 'fr' ? 'Statut' : 'الحالة'}
                        </p>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          {lang === 'fr' ? 'Certification valide' : 'شهادة سارية المفعول'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${lang === 'ar' ? 'rtl' : 'ltr'}`}>
      <nav className="fixed w-full z-50 bg-gradient-to-r from-blue-900 to-indigo-900 text-white backdrop-blur-xl border-b border-blue-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center hover:opacity-80 transition-opacity">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="ml-3 text-xl font-extrabold tracking-tight text-white">
                {content[lang].verify.brand}
              </span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => {
                  const next = lang === 'fr' ? 'ar' : 'fr';
                  setLang(next);
                  localStorage.setItem('lang', next);
                }}
                className="flex items-center px-3 py-2 rounded-full bg-white/10 text-white hover:text-white hover:bg-white/20 border border-white/20"
              >
                <img 
                  src={lang === 'fr' 
                    ? "https://flagcdn.com/w40/ma.png"
                    : "https://flagcdn.com/w40/fr.png"
                  }
                  alt={lang === 'fr' ? 'العربية' : 'Français'}
                  className="w-6 h-4 object-cover rounded"
                />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative bg-blue-900 pt-32 pb-32 lg:pt-48 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0">
          <img
            className="h-full w-full object-cover opacity-20"
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Verification background"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 mix-blend-multiply" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl mb-6">
            {content[lang].verify.hero.title}
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-blue-100 font-medium mb-4">
            {content[lang].verify.hero.subtitle}
          </p>
          <p className="max-w-3xl mx-auto text-lg text-blue-200 leading-relaxed">
            {content[lang].verify.hero.description}
          </p>
        </div>
      </div>

      <div className="relative -mt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-8 border-b border-gray-100 bg-gray-50/50">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-4">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {content[lang].verify.title}
                </h2>
                <p className="text-gray-600 mt-2">
                  {content[lang].verify.subtitle}
                </p>
              </div>
            </div>
            <div className="p-8">
              <form onSubmit={handleVerification} className="space-y-8">
                <div className="relative">
                  <label htmlFor="cin" className="block text-sm font-medium text-gray-700 mb-2">
                    {content[lang].verify.cin}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="cin"
                      value={cin}
                      onChange={(e) => setCin(e.target.value)}
                      placeholder={content[lang].verify.placeholder.cin}
                      className="block w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                    {content[lang].verify.fullName}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="fullName"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={content[lang].verify.placeholder.name}
                      className="block w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                    />
                  </div>
                </div>

                <div className="flex justify-center pt-4">
                  <button
                    type="submit"
                    disabled={isSearching || !cin.trim()}
                    className={`
                      w-full sm:w-auto min-w-[200px] flex items-center justify-center px-8 py-4 
                      text-base font-medium rounded-lg text-white 
                      ${isSearching || !cin.trim()
                        ? 'bg-blue-400 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg transform hover:-translate-y-0.5'
                      }
                      transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                    `}
                  >
                    {isSearching ? (
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <>
                        <Search className="h-5 w-5 mr-2" />
                        {content[lang].verify.search}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            <div className="px-8 py-6 bg-gray-50 border-t border-gray-100">
              {renderCertificationResults()}
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <span className="ml-3 text-2xl font-extrabold tracking-tight">
                  {content[lang].verify.brand}
                </span>
              </div>
              <p className="text-blue-200 text-sm leading-relaxed">
                {content[lang].verify.hero.description}
              </p>
            </div>
            
            <div className="md:text-right">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-200 mb-4">
                {lang === 'fr' ? 'Liens rapides' : 'روابط سريعة'}
              </h3>
              <ul className="space-y-3 inline-block text-left md:text-right">
                <li>
                  <a href="#" className="text-white/80 hover:text-white text-sm transition-colors flex items-center md:justify-end">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 md:order-2 md:mr-0 md:ml-2"></span>
                    <span className="md:order-1">{lang === 'fr' ? 'Politique de confidentialité' : 'سياسة الخصوصية'}</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white text-sm transition-colors flex items-center md:justify-end">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 md:order-2 md:mr-0 md:ml-2"></span>
                    <span className="md:order-1">{lang === 'fr' ? 'Conditions d\'utilisation' : 'شروط الاستخدام'}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-blue-200">
            © 2026 {content[lang].verify.brand}. {lang === 'fr' ? 'Tous droits réservés.' : 'جميع الحقوق محفوظة.'}
          </div>
        </div>
      </footer>
    </div>
  );
}
