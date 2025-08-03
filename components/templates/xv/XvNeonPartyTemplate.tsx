
import React from 'react';
import { RsvpForm, RsvpTheme } from '../../invitation-parts/RsvpForm';
import { CountdownTimer } from '../../invitation-parts/CountdownTimer';
import { TemplateComponentProps } from '../../../config/templateCatalog';
import { MusicIcon, MapPinIcon, ClockIcon, HighHeelIcon, InstagramIcon, CrownIcon } from '../../Icons';
import { SpecialMentionsSection, ItinerarySection } from '../../invitation-parts/Sections';

const XvNeonPartyTemplate: React.FC<TemplateComponentProps> = ({invitation, guestToRsvp, onRsvp}) => {

    const rsvpTheme: RsvpTheme = {
        buttonClasses: "px-8 py-3 rounded-full text-lg transition-all duration-300 bg-gray-700 hover:bg-gray-600 text-white",
        activeButtonClasses: "bg-pink-500 shadow-lg ring-2 ring-pink-400",
        inputClasses: "w-full p-2 bg-gray-800 border border-gray-600 rounded-md focus:ring-1 focus:ring-pink-500 focus:border-pink-500 text-white",
        submitButtonClasses: "w-full max-w-xs mx-auto py-3 px-4 bg-cyan-500 text-black font-bold rounded-lg hover:bg-cyan-400 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-300",
        successContainerClasses: "text-center p-8 bg-green-900/20 rounded-lg border border-green-500/30",
        successIconClasses: "w-16 h-16 text-green-400 mx-auto mb-4",
        successTitleClasses: "text-2xl font-bold text-green-300",
        successTextClasses: "text-green-400 mt-2",
    };

    return (
        <div className="max-w-4xl mx-auto bg-[#111] shadow-2xl my-8 font-sans text-gray-200">
            <style>{`
                .neon-text-pink { text-shadow: 0 0 5px #fff, 0 0 10px #fff, 0 0 20px #ff00de, 0 0 30px #ff00de, 0 0 40px #ff00de; }
                .neon-text-cyan { text-shadow: 0 0 5px #fff, 0 0 10px #fff, 0 0 20px #00ffff, 0 0 30px #00ffff, 0 0 40px #00ffff; }
                .hero-bg {
                    background-image: linear-gradient(rgba(17, 17, 17, 0.8), rgba(17, 17, 17, 1)), url(${invitation.mainPhotoUrl});
                }
                 @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
                .animate-fadeInUp { animation: fadeInUp 1s ease-out forwards; }
            `}</style>

            {/* Hero Section */}
            <section className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-white relative hero-bg">
                <div className="relative text-center p-4 z-10 animate-fadeInUp">
                    <h1 className="text-7xl md:text-9xl font-bold neon-text-pink">{invitation.hostNames}</h1>
                    <p className="mt-4 text-4xl md:text-5xl tracking-widest neon-text-cyan">{invitation.eventName}</p>
                    <p className="mt-8 text-2xl font-light">{new Date(invitation.mainDate).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</p>
                </div>
                {invitation.musicUrl && (
                     <a href={invitation.musicUrl} target="_blank" rel="noopener noreferrer" className="absolute bottom-8 right-8 z-10 p-3 bg-white/10 rounded-full text-white hover:bg-white/20 transition-all backdrop-blur-sm">
                        <MusicIcon className="w-6 h-6"/>
                    </a>
                )}
            </section>

            {/* Countdown Section */}
            <section className="py-20 px-6 text-center bg-black/50">
                <h2 className="text-4xl md:text-5xl mb-8 neon-text-cyan tracking-widest">LA FIESTA COMIENZA EN</h2>
                <CountdownTimer 
                    targetDate={`${invitation.mainDate}T${invitation.mainTime}`}
                    className="text-4xl md:text-6xl font-bold text-pink-400"
                    labelClassName="text-sm md:text-base text-cyan-400/70 uppercase tracking-widest"
                />
            </section>

            <section className="py-20 px-6 text-center">
                <HighHeelIcon className="w-20 h-20 mx-auto mb-6 text-pink-500"/>
                <p className="max-w-2xl mx-auto text-xl leading-relaxed">{invitation.welcomeMessage}</p>
            </section>

            <section className="py-20 px-6 bg-black/50">
                <div className="grid md:grid-cols-2 gap-12 max-w-3xl mx-auto text-center">
                    <div>
                        <ClockIcon className="w-12 h-12 mx-auto mb-4 text-cyan-400"/>
                        <h3 className="text-2xl font-bold tracking-wider neon-text-pink mb-2">HORA</h3>
                        <p className="text-2xl">{invitation.mainTime} hrs</p>
                    </div>
                     <div>
                        <MapPinIcon className="w-12 h-12 mx-auto mb-4 text-cyan-400"/>
                        <h3 className="text-2xl font-bold tracking-wider neon-text-pink mb-2">LUGAR</h3>
                        <p className="text-xl">{invitation.mainLocation}</p>
                        <a href={invitation.mainLocationUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 px-6 py-2 border border-cyan-500 text-cyan-400 rounded-full hover:bg-cyan-500 hover:text-black transition-colors font-bold">Ver en Mapa</a>
                    </div>
                </div>
                {invitation.additionalDetails && (
                    <div className="mt-16 text-center max-w-xl mx-auto p-6 bg-gray-900/50 rounded-lg border border-pink-500/30">
                        <h4 className="text-2xl font-bold neon-text-pink mb-4">Dress Code</h4>
                        <p className="text-lg">{invitation.additionalDetails}</p>
                    </div>
                 )}
            </section>

             {invitation.itinerary && invitation.itinerary.length > 0 && 
                <ItinerarySection 
                    items={invitation.itinerary} 
                    className=""
                    titleClassName="text-4xl md:text-5xl tracking-widest neon-text-cyan mb-12"
                    timeClassName="font-bold text-lg text-pink-400"
                    activityClassName="font-bold text-xl text-white"
                    descriptionClassName="mt-1 text-gray-400"
                />}
            
            {invitation.padrinos && invitation.padrinos.length > 0 && 
                <SpecialMentionsSection
                    items={invitation.padrinos}
                    title="Mis Padrinos"
                    className="bg-black/50"
                    titleClassName="text-4xl md:text-5xl tracking-widest neon-text-cyan mb-10"
                    itemTitleClassName="text-xl font-bold text-pink-400"
                    itemNamesClassName="mt-2 text-lg text-gray-300"
                />}
            
             {invitation.courtOfHonor && invitation.courtOfHonor.length > 0 && 
                <SpecialMentionsSection
                    items={invitation.courtOfHonor}
                    title="Corte de Honor"
                    className=""
                    titleClassName="text-4xl md:text-5xl tracking-widest neon-text-cyan mb-10"
                    itemTitleClassName="text-xl font-bold text-pink-400"
                    itemNamesClassName="mt-2 text-lg text-gray-300"
                />}
            
            <section className="py-20 px-6 text-center bg-black/50">
                <h2 className="text-4xl md:text-5xl tracking-widest neon-text-cyan mb-8">Confirma Tu Asistencia</h2>
                <div className="max-w-lg mx-auto">
                    <RsvpForm guest={guestToRsvp} onRsvp={onRsvp} theme={rsvpTheme} />
                </div>
            </section>

             {invitation.hashtag && (
                <section className="py-20 px-6 text-center">
                    <InstagramIcon className="w-16 h-16 text-pink-500 mx-auto mb-4" />
                    <h3 className="text-3xl font-bold mb-4">¡Comparte los momentos!</h3>
                    <p className="text-2xl font-bold text-cyan-400 mt-2 neon-text-cyan">{invitation.hashtag}</p>
                </section>
            )}

            <footer className="py-12 text-center bg-black">
                <CrownIcon className="w-20 h-20 mx-auto mb-4 text-pink-500" />
                <p className="text-4xl neon-text-pink">¡Te espero!</p>
            </footer>
        </div>
    );
};

export default XvNeonPartyTemplate;
