
import React from 'react';
import { RsvpForm, RsvpTheme } from '../../invitation-parts/RsvpForm';
import { TemplateComponentProps } from '../../../config/templateCatalog';
import { CalendarIcon, ClockIcon, MapPinIcon, GiftIcon, PhotoIcon, MusicIcon, RingsIcon, DressCodeIcon, FloralDividerIcon } from '../../Icons';
import { ItinerarySection, SpecialMentionsSection } from '../../invitation-parts/Sections';


const TraditionalWeddingTemplate: React.FC<TemplateComponentProps> = ({invitation, guestToRsvp, onRsvp}) => {
    const iconColor = 'text-rose-800/50';

    const rsvpTheme: RsvpTheme = {
        buttonClasses: "px-8 py-3 rounded-full text-lg transition-all bg-rose-100/70 hover:bg-rose-200/70",
        activeButtonClasses: "bg-rose-400 text-white shadow-lg",
        inputClasses: "w-full p-2 border-stone-300 rounded-md focus:ring-1 focus:ring-rose-400 focus:border-rose-400 text-gray-800",
        submitButtonClasses: "w-full max-w-xs mx-auto py-3 px-4 bg-rose-500 text-white rounded-lg hover:bg-rose-600 disabled:bg-stone-400 disabled:cursor-not-allowed transition-colors duration-300",
        successContainerClasses: "text-center p-8 bg-green-50/50 rounded-lg border border-green-200",
        successIconClasses: "w-16 h-16 text-green-500 mx-auto mb-4",
        successTitleClasses: "text-2xl font-serif text-green-800",
        successTextClasses: "text-green-700 mt-2",
    };

    return (
      <div className="max-w-4xl mx-auto bg-[#fdfaf6] shadow-2xl my-8 font-serif text-stone-700">
        <style>{`
            .watercolor-bg {
                background-color: #fdfaf6;
                background-image: url(https://www.transparenttextures.com/patterns/watercolor.png);
            }
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
            .animate-fadeInUp { animation: fadeInUp 1s ease-out forwards; }
        `}</style>
        
        {/* Hero Section */}
        <section style={{ backgroundImage: `url(${invitation.mainPhotoUrl})` }} className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-white relative">
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="relative text-center p-4 z-10 animate-fadeInUp" style={{textShadow: '0 1px 3px rgba(0,0,0,0.4)'}}>
                <p className="font-script text-5xl md:text-6xl mb-4">Nos Casamos</p>
                <h1 className="font-serif text-6xl md:text-8xl font-bold">{invitation.hostNames}</h1>
                <p className="mt-6 text-xl">{new Date(invitation.mainDate).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</p>
            </div>
             {invitation.musicUrl && (
                 <a href={invitation.musicUrl} target="_blank" rel="noopener noreferrer" className="absolute bottom-8 right-8 z-10 p-3 bg-white/20 rounded-full text-white hover:bg-white/40 transition-all backdrop-blur-sm">
                    <MusicIcon className="w-6 h-6"/>
                </a>
            )}
        </section>

        {/* Welcome & Parents Section */}
        <section className="py-20 px-6 text-center watercolor-bg">
             <p className="max-w-2xl mx-auto text-lg leading-relaxed">{invitation.welcomeMessage}</p>
             {(invitation.parents_bride || invitation.parents_groom) && (
                 <div className="mt-12">
                    <FloralDividerIcon className="w-48 mx-auto text-rose-800/40" />
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                        {invitation.parents_bride && (
                            <div className="text-center">
                                <h3 className="font-script text-3xl text-rose-800/80">Padres de la Novia</h3>
                                <p className="mt-2 text-lg">{invitation.parents_bride.join(' y ')}</p>
                            </div>
                        )}
                        {invitation.parents_groom && (
                            <div className="text-center">
                                <h3 className="font-script text-3xl text-rose-800/80">Padres del Novio</h3>
                                <p className="mt-2 text-lg">{invitation.parents_groom.join(' y ')}</p>
                            </div>
                        )}
                    </div>
                 </div>
             )}
        </section>

        {/* Locations Section */}
        <section className="py-20 px-6">
            <h2 className="font-script text-5xl md:text-6xl text-stone-700 mb-12 text-center">La Celebración</h2>
            <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                <div className="text-center flex flex-col items-center">
                    <CalendarIcon className="w-10 h-10 text-rose-800/50 mb-2" />
                    <p className="text-xl">{new Date(invitation.mainDate).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</p>
                </div>
                 <div className="text-center flex flex-col items-center">
                    <ClockIcon className="w-10 h-10 text-rose-800/50 mb-2" />
                    <p className="text-xl">{invitation.mainTime} hrs.</p>
                </div>
                <div className="text-center md:col-span-2">
                    <MapPinIcon className="w-10 h-10 text-rose-800/50 mx-auto mb-2" />
                    <p className="text-xl">{invitation.mainLocation}</p>
                    <a href={invitation.mainLocationUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 px-6 py-2 border border-rose-400 text-rose-500 rounded-full hover:bg-rose-400 hover:text-white transition-colors">Ver en Mapa</a>
                </div>
            </div>
        </section>
        
        {invitation.itinerary && invitation.itinerary.length > 0 && (
            <ItinerarySection 
                items={invitation.itinerary}
                className="watercolor-bg"
                titleClassName="font-script text-5xl md:text-6xl text-stone-700 mb-12"
                timeClassName="font-bold text-lg text-rose-500"
                activityClassName="font-bold text-xl"
                descriptionClassName="mt-1 text-stone-600"
            />
        )}
        
        {invitation.specialMentions && invitation.specialMentions.length > 0 && (
            <SpecialMentionsSection
                items={invitation.specialMentions}
                title="Con la Bendición de"
                className="py-20 px-6"
                titleClassName="font-script text-5xl md:text-6xl text-stone-700 mb-10"
                itemTitleClassName="text-xl"
                itemNamesClassName="mt-2 text-lg text-stone-600"
            />
        )}
        
        <section className="py-20 px-6 watercolor-bg">
            <FloralDividerIcon className="w-48 mx-auto text-rose-800/40" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-4xl mx-auto items-start mt-12">
                {invitation.additionalDetails && (
                   <div className="text-center">
                        <DressCodeIcon className={`${iconColor} w-16 h-16 mx-auto mb-4`} />
                       <h3 className="font-script text-4xl text-stone-700 mb-2">Código de Vestimenta</h3>
                       <p className="text-lg">{invitation.additionalDetails}</p>
                   </div>
                )}
                {invitation.giftRegistryUrl && (
                    <div className="text-center">
                       <GiftIcon className={`${iconColor} w-16 h-16 mx-auto mb-4`} />
                       <h3 className="font-script text-4xl text-stone-700 mb-4">Mesa de Regalos</h3>
                       <p className="text-lg max-w-sm mx-auto mb-4">Tu presencia es nuestro mejor regalo.</p>
                       <a href={invitation.giftRegistryUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 px-8 py-3 bg-rose-400 text-white rounded-lg hover:bg-rose-500 transition-colors">Ver Opciones</a>
                    </div>
                )}
            </div>
        </section>

        <section className="py-20 px-6 text-center">
           <h2 className="font-script text-5xl md:text-6xl text-stone-700 mb-8">Confirmar Asistencia</h2>
           <div className="max-w-lg mx-auto">
               <RsvpForm onRsvp={onRsvp} guest={guestToRsvp} theme={rsvpTheme} />
           </div>
       </section>
        
        {invitation.photoGalleryUrls && invitation.photoGalleryUrls.length > 0 && (
            <section className="py-20 px-6 watercolor-bg">
                <div className="text-center">
                    <h2 className="font-script text-5xl md:text-6xl text-stone-700 mb-10">Nuestra Galería</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {invitation.photoGalleryUrls.map((url, index) => (
                        <div key={index} className="p-1 bg-white shadow-md rounded-sm">
                           <img src={url} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover rounded-sm"/>
                        </div>
                    ))}
                </div>
            </section>
        )}
        
        <footer className="py-16 text-center">
             <RingsIcon className={`${iconColor} w-20 h-20 mx-auto mb-4`} />
             <p className="font-script text-6xl text-rose-800/80">{invitation.hostNames}</p>
        </footer>
      </div>
    );
};

export default TraditionalWeddingTemplate;
