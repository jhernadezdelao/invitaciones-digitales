
import React from 'react';
import { RsvpForm, RsvpTheme } from '../../invitation-parts/RsvpForm';
import { GallerySection, GiftRegistrySection, ItinerarySection, SpecialMentionsSection } from '../../invitation-parts/Sections';
import { TemplateComponentProps } from '../../../config/templateCatalog';
import { CalendarIcon, ClockIcon, MapPinIcon, MusicIcon } from '../../Icons';

const DefaultTemplate: React.FC<TemplateComponentProps> = ({invitation, guestToRsvp, onRsvp}) => {
    
    const rsvpTheme: RsvpTheme = {
        buttonClasses: "px-8 py-3 rounded-full text-lg transition-all bg-gray-200 hover:bg-gray-300",
        activeButtonClasses: "bg-stone-700 text-white shadow-lg",
        inputClasses: "w-full p-2 border border-stone-300 rounded-md focus:ring-1 focus:ring-stone-500 focus:border-transparent text-gray-800",
        submitButtonClasses: "w-full max-w-xs mx-auto py-3 px-4 bg-stone-700 text-white rounded-lg hover:bg-stone-800 disabled:bg-stone-400 disabled:cursor-not-allowed transition-colors duration-300",
        successContainerClasses: "text-center p-8 bg-blue-50 rounded-lg border border-blue-200",
        successIconClasses: "w-16 h-16 text-blue-500 mx-auto mb-4",
        successTitleClasses: "text-2xl font-serif text-blue-800",
        successTextClasses: "text-blue-700 mt-2",
    };

    return (
        <div className="max-w-4xl mx-auto bg-white shadow-2xl my-8">
            <section style={{ backgroundImage: `url(${invitation.mainPhotoUrl})` }} className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-white relative">
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative text-center p-4 z-10 animate-fade-in-up">
                    <p className={`text-2xl font-serif mb-4`}>Estás invitado a</p>
                    <h1 className={`text-6xl md:text-8xl font-bold font-serif`}>{invitation.eventName}</h1>
                    <p className="mt-6 text-xl">{new Date(invitation.mainDate).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</p>
                </div>
                {invitation.musicUrl && (
                     <a href={invitation.musicUrl} target="_blank" rel="noopener noreferrer" className="absolute bottom-8 right-8 z-10 p-3 bg-white/20 rounded-full text-white hover:bg-white/40 transition-all backdrop-blur-sm">
                        <MusicIcon className="w-6 h-6"/>
                    </a>
                )}
            </section>
            
            <section className="py-20 px-6 text-center bg-[#F8F7F4]">
                 <h2 className={`text-4xl md:text-5xl font-serif text-stone-800 mb-6`}>Un evento de {invitation.hostNames}</h2>
                 <p className="max-w-2xl mx-auto text-lg text-stone-600 leading-relaxed">{invitation.welcomeMessage}</p>
            </section>

            <section className="py-20 px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="text-center">
                        <h3 className={`text-3xl font-serif text-stone-800 mb-8`}>Detalles del Evento</h3>
                        <div className="space-y-6">
                           <div className="flex items-center justify-center space-x-4">
                               <CalendarIcon className="w-8 h-8 text-stone-500"/>
                               <span className="text-xl">{new Date(invitation.mainDate).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</span>
                           </div>
                           <div className="flex items-center justify-center space-x-4">
                               <ClockIcon className="w-8 h-8 text-stone-500"/>
                               <span className="text-xl">{invitation.mainTime}</span>
                           </div>
                           <div className="flex items-center justify-center space-x-4">
                               <MapPinIcon className="w-8 h-8 text-stone-500"/>
                               <span className="text-xl">{invitation.mainLocation}</span>
                           </div>
                           <a href={invitation.mainLocationUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 px-6 py-2 border border-stone-700 text-stone-700 rounded-full hover:bg-stone-700 hover:text-white transition-colors">Ver en Mapa</a>
                        </div>
                    </div>
                     <div className="text-center">
                        {invitation.secondaryLocation && (
                            <>
                                <h3 className={`text-3xl font-serif text-stone-800 mb-8`}>Segunda Ubicación</h3>
                                <div className="space-y-6">
                                    <div className="flex items-center justify-center space-x-4">
                                        <MapPinIcon className="w-8 h-8 text-stone-500"/>
                                        <span className="text-xl">{invitation.secondaryLocation}</span>
                                    </div>
                                    <a href={invitation.secondaryLocationUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 px-6 py-2 border border-stone-700 text-stone-700 rounded-full hover:bg-stone-700 hover:text-white transition-colors">Ver en Mapa</a>
                                </div>
                            </>
                        )}
                    </div>
                </div>
                 {invitation.additionalDetails && (
                    <div className="mt-16 text-center max-w-xl mx-auto p-6 bg-stone-100 rounded-lg">
                        <h4 className={`text-2xl font-serif text-stone-800 mb-4`}>Detalles Adicionales</h4>
                        <p className="text-stone-600">{invitation.additionalDetails}</p>
                    </div>
                 )}
            </section>
            
            {invitation.itinerary && invitation.itinerary.length > 0 && 
                <ItinerarySection 
                    items={invitation.itinerary} 
                    className="bg-[#F8F7F4]"
                    titleClassName="text-4xl md:text-5xl font-serif text-stone-800 mb-12"
                    timeClassName="font-bold text-lg font-serif text-stone-700"
                    activityClassName="font-bold text-xl font-serif text-stone-800"
                    descriptionClassName="mt-1 text-stone-600"
                />}
            
            {invitation.specialMentions && invitation.specialMentions.length > 0 && 
                <SpecialMentionsSection
                    items={invitation.specialMentions}
                    title="Personas Especiales"
                    titleClassName="text-4xl md:text-5xl font-serif text-stone-800 mb-10"
                    itemTitleClassName="font-serif text-xl text-stone-800"
                    itemNamesClassName="mt-2 text-lg text-stone-600"
                />}

             <section className="py-20 px-6 text-center bg-[#F8F7F4]">
                <h2 className={`text-4xl md:text-5xl font-serif text-stone-800 mb-8`}>Confirmar Asistencia</h2>
                <div className="max-w-lg mx-auto">
                    <RsvpForm guest={guestToRsvp} onRsvp={onRsvp} theme={rsvpTheme} />
                </div>
            </section>

            {invitation.giftRegistryUrl && (
                <GiftRegistrySection
                    url={invitation.giftRegistryUrl}
                    message="Tu presencia es nuestro mayor regalo, pero si deseas obsequiarnos algo, puedes hacerlo aquí."
                    buttonText="Ver Opciones"
                    titleClassName="text-4xl md:text-5xl font-serif text-stone-800 mb-4"
                    messageClassName="text-stone-600 max-w-md mx-auto mb-8"
                    buttonClassName="inline-block px-8 py-3 bg-stone-700 text-white rounded-full hover:bg-stone-800 transition-colors"
                />
            )}

            {invitation.photoGalleryUrls && invitation.photoGalleryUrls.length > 0 && (
                <GallerySection
                    urls={invitation.photoGalleryUrls}
                    className="bg-[#F8F7F4]"
                    titleClassName="text-4xl md:text-5xl font-serif text-stone-800 mb-10"
                    imageClassName="hover:shadow-xl transition-shadow duration-300"
                />
            )}

            <footer className="py-12 text-center">
                 <p className={`text-2xl font-serif text-stone-800`}>{invitation.hostNames}</p>
                 <p className="text-stone-500 mt-2">¡Esperamos verte!</p>
            </footer>
        </div>
    );
}

export default DefaultTemplate;
