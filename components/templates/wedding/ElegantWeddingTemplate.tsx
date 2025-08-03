
import React from 'react';
import { RsvpForm, RsvpTheme } from '../../invitation-parts/RsvpForm';
import { CountdownTimer } from '../../invitation-parts/CountdownTimer';
import { TemplateComponentProps } from '../../../config/templateCatalog';
import { GiftIcon, PhotoIcon, MusicIcon, RingsIcon, ChurchIcon, PartyIcon, DressCodeIcon, InstagramIcon, ClipboardListIcon, SparklesIcon, LeafDividerIcon } from '../../Icons';

const ElegantWeddingTemplate: React.FC<TemplateComponentProps> = ({invitation, guestToRsvp, onRsvp}) => {
    
    const rsvpTheme: RsvpTheme = {
        buttonClasses: "px-8 py-3 rounded-full text-lg transition-all duration-300 bg-white/10 hover:bg-white/20",
        activeButtonClasses: "bg-amber-400 text-stone-900 shadow-lg ring-2 ring-amber-200",
        inputClasses: "w-full p-2 bg-white/5 border border-stone-600 rounded-md focus:ring-1 focus:ring-amber-400 focus:border-transparent text-white",
        submitButtonClasses: "w-full max-w-xs mx-auto py-3 px-4 bg-amber-500 text-stone-900 font-bold rounded-lg hover:bg-amber-400 disabled:bg-stone-500 disabled:cursor-not-allowed transition-colors duration-300",
        successContainerClasses: "text-center p-8 bg-green-900/20 rounded-lg border border-green-400/20",
        successIconClasses: "w-16 h-16 text-green-400 mx-auto mb-4",
        successTitleClasses: "text-2xl font-serif text-green-300",
        successTextClasses: "text-green-400 mt-2",
    };

    return (
      <div className="max-w-4xl mx-auto bg-[#1a1a1a] shadow-2xl my-8 font-sans text-stone-300">
        <style>{`
            .parallax {
                background-image: url('${invitation.mainPhotoUrl}');
                min-height: 100vh;
                background-attachment: fixed;
                background-position: center;
                background-repeat: no-repeat;
                background-size: cover;
            }
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
            .animate-fadeInUp { animation: fadeInUp 1s ease-out forwards; }
        `}</style>
        
        {/* Hero Section */}
        <section className="parallax flex flex-col justify-center items-center text-white relative">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="relative text-center p-4 z-10 animate-fadeInUp" style={{textShadow: '0 2px 8px rgba(0,0,0,0.7)'}}>
                <RingsIcon className="w-16 h-16 mx-auto mb-4 text-white/80" />
                <p className="font-serif text-2xl md:text-3xl mb-4 tracking-wider">{invitation.eventName}</p>
                <h1 className="font-serif text-6xl md:text-8xl font-bold">{invitation.hostNames}</h1>
                <p className="mt-6 text-xl">{new Date(invitation.mainDate).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</p>
            </div>
             {invitation.musicUrl && (
                 <a href={invitation.musicUrl} target="_blank" rel="noopener noreferrer" className="absolute bottom-8 right-8 z-10 p-3 bg-white/20 rounded-full text-white hover:bg-white/40 transition-all backdrop-blur-sm">
                    <MusicIcon className="w-6 h-6"/>
                </a>
            )}
        </section>

        {/* Countdown Section */}
        <section className="py-20 px-6 text-center bg-black/50">
            <h2 className="font-serif text-4xl md:text-5xl text-amber-300/80 mb-6">Faltan</h2>
            <CountdownTimer 
                targetDate={`${invitation.mainDate}T${invitation.mainTime}`}
                className="text-4xl md:text-6xl font-serif text-amber-300/90"
                labelClassName="text-sm md:text-base text-amber-300/70 uppercase tracking-widest"
            />
        </section>

        {/* Welcome & Parents Section */}
        <section className="py-20 px-6 text-center bg-[#FDFBF8] text-stone-700">
             <p className="max-w-3xl mx-auto text-lg leading-relaxed">{invitation.welcomeMessage}</p>
             {(invitation.parents_bride || invitation.parents_groom) && (
                 <div className="mt-16">
                     <LeafDividerIcon className="w-48 mx-auto text-amber-800/50" />
                     <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                         {invitation.parents_bride && (
                             <div className="text-center">
                                <h3 className="font-serif text-xl text-amber-900/80">Padres de la Novia</h3>
                                <p className="mt-2 text-lg">{invitation.parents_bride.join(' y ')}</p>
                             </div>
                         )}
                         {invitation.parents_groom && (
                             <div className="text-center">
                                <h3 className="font-serif text-xl text-amber-900/80">Padres del Novio</h3>
                                <p className="mt-2 text-lg">{invitation.parents_groom.join(' y ')}</p>
                             </div>
                         )}
                     </div>
                 </div>
             )}
        </section>

        {/* Locations Section */}
        <section className="py-20 px-6 bg-[#1a1a1a]">
             <div className="grid md:grid-cols-2 gap-x-12 gap-y-16 max-w-4xl mx-auto">
                <div className="text-center">
                    <ChurchIcon className="w-16 h-16 text-amber-400/70 mx-auto mb-4" />
                    <h3 className="font-serif text-3xl text-stone-100 mb-4">Ceremonia</h3>
                    <p className="text-lg">{invitation.secondaryLocation}</p>
                    <p className="text-lg">{new Date(invitation.mainDate).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' , timeZone: 'UTC'})}, {invitation.mainTime} hrs</p>
                    <a href={invitation.secondaryLocationUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 px-6 py-2 border border-amber-400/80 text-amber-400/80 rounded-full hover:bg-amber-400/80 hover:text-white transition-colors">Ver en Mapa</a>
                </div>
                 <div className="text-center">
                    <PartyIcon className="w-16 h-16 text-amber-400/70 mx-auto mb-4" />
                    <h3 className="font-serif text-3xl text-stone-100 mb-4">Recepción</h3>
                    <p className="text-lg">{invitation.mainLocation}</p>
                     <p className="text-lg">Después de la ceremonia</p>
                    <a href={invitation.mainLocationUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 px-6 py-2 border border-amber-400/80 text-amber-400/80 rounded-full hover:bg-amber-400/80 hover:text-white transition-colors">Ver en Mapa</a>
                 </div>
             </div>
        </section>
        
        {/* Itinerary Section */}
        {invitation.itinerary && invitation.itinerary.length > 0 && (
            <section className="py-20 px-6 bg-[#FDFBF8] text-stone-700">
                <div className="text-center">
                    <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-12">Itinerario del Evento</h2>
                </div>
                <div className="max-w-2xl mx-auto relative border-l-2 border-amber-800/20 ml-6 md:ml-auto md:border-l-0">
                    {invitation.itinerary.map((item, index) => (
                        <div key={index} className="relative flex items-start gap-6 mb-12">
                            <div className="absolute -left-[1.3rem] md:left-1/2 md:-translate-x-1/2 mt-1.5 w-10 h-10 bg-amber-800/80 text-white rounded-full flex items-center justify-center font-bold text-lg ring-8 ring-[#FDFBF8]">{item.time.substring(0,2)}</div>
                            <div className="md:w-1/2 md:text-right md:pr-12 pt-2.5">
                                <p className="font-bold text-lg font-serif text-stone-700">{item.time}</p>
                            </div>
                            <div className="md:w-1/2 md:pl-6 pt-1.5">
                                <h3 className="font-bold text-xl font-serif text-stone-800">{item.activity}</h3>
                                {item.description && <p className="mt-1 text-stone-600">{item.description}</p>}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        )}
        
        {/* Special Mentions Section */}
        {invitation.specialMentions && invitation.specialMentions.length > 0 && (
            <section className="py-20 px-6 text-center bg-[#1a1a1a]">
                <SparklesIcon className="w-16 h-16 text-amber-400/70 mx-auto mb-6" />
                <h2 className="font-serif text-4xl md:text-5xl text-stone-100 mb-10">Personas Especiales</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                    {invitation.specialMentions.map((mention, index) => (
                        <div key={index} className="text-center">
                            <h3 className="font-serif text-xl text-stone-100">{mention.title}</h3>
                            <p className="mt-2 text-lg text-stone-400">{mention.names.join(', ')}</p>
                        </div>
                    ))}
                </div>
            </section>
        )}

        {/* RSVP Section */}
        <section className="py-20 px-6 text-center bg-black/50">
           <h2 className="font-serif text-4xl md:text-5xl text-amber-300/80 mb-8">Confirmar Asistencia</h2>
           <div className="max-w-lg mx-auto">
              <RsvpForm onRsvp={onRsvp} guest={guestToRsvp} theme={rsvpTheme} />
           </div>
       </section>
        
        {/* Details Section (Dress code, Gifts, Gallery) */}
        <section className="py-20 px-6 grid grid-cols-1 md:grid-cols-2 gap-16 max-w-4xl mx-auto items-start bg-[#FDFBF8] text-stone-700">
            {invitation.additionalDetails && (
               <div className="text-center">
                   <DressCodeIcon className="w-16 h-16 text-amber-800/70 mx-auto mb-4" />
                   <h3 className="font-serif text-3xl text-stone-800 mb-4">Código de Vestimenta</h3>
                   <p className="text-lg">{invitation.additionalDetails}</p>
               </div>
            )}
            {invitation.giftRegistryUrl && (
                <div className="text-center">
                   <GiftIcon className="w-16 h-16 text-amber-800/70 mx-auto mb-4" />
                   <h3 className="font-serif text-3xl text-stone-800 mb-4">Mesa de Regalos</h3>
                   <p className="text-lg max-w-sm mx-auto mb-4">Tu presencia es nuestro mejor regalo.</p>
                   <a href={invitation.giftRegistryUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 px-8 py-3 bg-amber-800/80 text-white rounded-full hover:bg-amber-900/90 transition-colors">Ver Opciones</a>
                </div>
            )}
        </section>

        {invitation.photoGalleryUrls && invitation.photoGalleryUrls.length > 0 && (
            <section className="py-20 px-6 bg-[#1a1a1a]">
                <div className="text-center">
                    <PhotoIcon className="w-16 h-16 text-amber-400/70 mx-auto mb-6"/>
                    <h2 className="font-serif text-4xl md:text-5xl text-stone-100 mb-10">Nuestra Historia</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {invitation.photoGalleryUrls.map((url, index) => (
                        <div key={index} className="overflow-hidden">
                           <img src={url} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover shadow-md hover:scale-105 transition-transform duration-300"/>
                        </div>
                    ))}
                </div>
            </section>
        )}
        
        {/* Hashtag Section */}
        {invitation.hashtag && (
            <section className="py-20 px-6 text-center bg-[#FDFBF8] text-stone-700">
                <InstagramIcon className="w-16 h-16 text-amber-800/70 mx-auto mb-4" />
                <h3 className="font-serif text-3xl text-stone-800 mb-4">¡Comparte tus fotos!</h3>
                <p className="text-lg">Usa nuestro hashtag para que no nos perdamos ningún momento.</p>
                <p className="text-2xl font-bold text-amber-800/90 mt-2">{invitation.hashtag}</p>
            </section>
        )}

        {/* Footer */}
        <footer className="py-16 text-center bg-black text-white">
             <p className="font-serif text-3xl">¡Gracias por acompañarnos!</p>
             <p className="font-serif text-5xl text-amber-300/90 mt-4">{invitation.hostNames}</p>
        </footer>
      </div>
    );
};

export default ElegantWeddingTemplate;
