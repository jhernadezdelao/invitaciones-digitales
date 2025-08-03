
import React from 'react';
import { RsvpForm, RsvpTheme } from '../../invitation-parts/RsvpForm';
import { TemplateComponentProps } from '../../../config/templateCatalog';
import { CakeIcon, ClockIcon, GiftIcon, LionIcon, MapPinIcon } from '../../Icons';
import { GallerySection } from '../../invitation-parts/Sections';

const BirthdayJungleAdventureTemplate: React.FC<TemplateComponentProps> = ({invitation, guestToRsvp, onRsvp}) => {

    const rsvpTheme: RsvpTheme = {
        buttonClasses: "px-8 py-3 rounded-full text-lg transition-all bg-yellow-200 hover:bg-yellow-300 text-yellow-900 font-bold",
        activeButtonClasses: "bg-orange-500 text-white shadow-lg ring-2 ring-orange-300",
        inputClasses: "w-full p-2 border-green-800/50 rounded-md focus:ring-1 focus:ring-orange-500 focus:border-orange-500 text-gray-800",
        submitButtonClasses: "w-full max-w-xs mx-auto py-3 px-4 bg-green-700 text-white font-bold rounded-lg hover:bg-green-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-300",
        successContainerClasses: "text-center p-8 bg-green-100/50 rounded-lg border border-green-300",
        successIconClasses: "w-16 h-16 text-green-600 mx-auto mb-4",
        successTitleClasses: "text-2xl font-bold text-green-800",
        successTextClasses: "text-green-700 mt-2",
    };
    
    return (
        <div className="max-w-4xl mx-auto bg-[#f4f1e9] shadow-2xl my-8 font-sans text-[#4a403a]">
             <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&display=swap');
                .font-fun { font-family: 'Fredoka One', cursive; }
                .jungle-bg {
                    background-color: #d1e7dd;
                    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill='%2395c2a3' fill-opacity='0.4'%3E%3Cpath fill-rule='evenodd' d='M11 0l5 20-5-5-5 5L11 0zm22 11l5 20-5-5-5 5L33 11zm55 22l5 20-5-5-5 5L88 33zm-77 55l5 20-5-5-5 5L11 88zm22 11l5 20-5-5-5 5L33 99z'/%3E%3C/g%3E%3C/svg%3E");
                }
                 @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
                .animate-fadeInUp { animation: fadeInUp 1s ease-out forwards; }
            `}</style>

            <section style={{backgroundImage: `url(${invitation.mainPhotoUrl})`}} className="h-[70vh] bg-cover bg-center flex flex-col justify-center items-center text-white relative">
                <div className="absolute inset-0 bg-black/30"></div>
                <div className="relative text-center p-4 z-10 animate-fadeInUp">
                    <p className="font-fun text-4xl md:text-5xl drop-shadow-lg text-yellow-300">¡Estás invitado a la</p>
                    <h1 className="font-fun text-5xl md:text-7xl drop-shadow-xl text-white">{invitation.eventName}!</h1>
                </div>
            </section>

             <section className="py-16 px-6 text-center -mt-20 relative z-20">
                <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
                    <LionIcon className="w-24 h-24 mx-auto mb-4 text-orange-500 -mt-20 bg-white rounded-full p-2"/>
                    <p className="text-xl leading-relaxed">{invitation.welcomeMessage}</p>
                </div>
             </section>

             <section className="py-16 px-6 jungle-bg">
                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
                    <div className="bg-white/70 p-6 rounded-lg shadow-md">
                        <CakeIcon className="w-12 h-12 mx-auto mb-3 text-green-700"/>
                        <h3 className="font-fun text-2xl text-green-800 mb-1">QUÉ</h3>
                        <p className="text-lg">Fiesta de Cumpleaños</p>
                    </div>
                     <div className="bg-white/70 p-6 rounded-lg shadow-md">
                        <ClockIcon className="w-12 h-12 mx-auto mb-3 text-green-700"/>
                        <h3 className="font-fun text-2xl text-green-800 mb-1">CUÁNDO</h3>
                        <p className="text-lg">{new Date(invitation.mainDate).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', timeZone: 'UTC' })} a las {invitation.mainTime} hrs</p>
                    </div>
                     <div className="bg-white/70 p-6 rounded-lg shadow-md">
                        <MapPinIcon className="w-12 h-12 mx-auto mb-3 text-green-700"/>
                        <h3 className="font-fun text-2xl text-green-800 mb-1">DÓNDE</h3>
                        <p className="text-lg">{invitation.mainLocation}</p>
                         <a href={invitation.mainLocationUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 px-4 py-1 bg-orange-500 text-white text-sm rounded-full hover:bg-orange-600 transition-colors font-bold">Ver Mapa</a>
                    </div>
                </div>
                 {invitation.additionalDetails && (
                    <div className="mt-12 text-center max-w-xl mx-auto p-6 bg-yellow-100/80 rounded-lg border-2 border-dashed border-yellow-400">
                        <h4 className="font-fun text-2xl text-yellow-800 mb-2">¡Ojo, explorador!</h4>
                        <p className="text-yellow-900">{invitation.additionalDetails}</p>
                    </div>
                 )}
             </section>

            {invitation.photoGalleryUrls && invitation.photoGalleryUrls.length > 0 && (
                <GallerySection
                    urls={invitation.photoGalleryUrls}
                    title="Fotos de la Aventura"
                    className="py-16"
                    titleClassName="font-fun text-4xl text-green-800 mb-10"
                    imageContainerClassName="max-w-4xl mx-auto"
                    imageClassName="rounded-xl border-4 border-white shadow-lg"
                />
            )}

            <section className="py-20 px-6 text-center jungle-bg">
                <h2 className="font-fun text-4xl md:text-5xl text-green-800 mb-8">¿Vienes a la aventura?</h2>
                <div className="max-w-lg mx-auto bg-white/70 p-8 rounded-xl shadow-lg">
                    <RsvpForm guest={guestToRsvp} onRsvp={onRsvp} theme={rsvpTheme} />
                </div>
            </section>
            
            {invitation.giftRegistryUrl && (
                <section className="py-16 px-6 text-center">
                    <GiftIcon className="w-16 h-16 text-orange-500 mx-auto mb-4"/>
                     <h3 className="font-fun text-3xl text-orange-600 mb-2">Lista de Regalos</h3>
                     <p className="text-lg max-w-sm mx-auto mb-4">¡Tu presencia es el mejor regalo! Pero si quieres darme una sorpresa, aquí hay algunas ideas.</p>
                     <a href={invitation.giftRegistryUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 px-8 py-3 bg-green-700 text-white font-bold rounded-lg hover:bg-green-800 transition-colors">Ver Regalos</a>
                </section>
            )}

            <footer className="py-8 text-center bg-green-800 text-white">
                <p className="font-fun text-3xl">¡No faltes!</p>
            </footer>
        </div>
    );
};

export default BirthdayJungleAdventureTemplate;
