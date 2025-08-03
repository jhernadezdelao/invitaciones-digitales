import React from "react";
import { ItineraryItem, SpecialMention } from "../../types";
import { ClipboardListIcon, SparklesIcon, GiftIcon, PhotoIcon } from "../Icons";

interface SectionProps {
  title: string;
  icon?: React.ReactNode;
  className?: string;
  titleClassName?: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({
  title,
  icon,
  className,
  titleClassName,
  children,
}) => (
  <section className={`py-20 px-6 ${className}`}>
    <div className="text-center">
      {icon}
      <h2 className={titleClassName}>{title}</h2>
    </div>
    {children}
  </section>
);

interface ItineraryProps {
  items: ItineraryItem[];
  className?: string;
  titleClassName?: string;
  itemClassName?: string;
  timeClassName?: string;
  activityClassName?: string;
  descriptionClassName?: string;
}
export const ItinerarySection: React.FC<ItineraryProps> = ({
  items,
  className,
  titleClassName,
  itemClassName,
  timeClassName,
  activityClassName,
  descriptionClassName,
}) => (
  <Section
    title="Itinerario"
    icon={
      <ClipboardListIcon className="w-16 h-16 text-stone-400 mx-auto mb-6" />
    }
    className={className}
    titleClassName={titleClassName}
  >
    <div className="max-w-2xl mx-auto relative border-l-2 border-stone-200 ml-4 mt-12">
      {items.map((item, index) => (
        <div
          key={index}
          className={`relative flex items-start gap-8 mb-10 pl-12 ${itemClassName}`}
        >
          <div className="absolute left-0 -translate-x-1/2 mt-1 w-4 h-4 bg-stone-400 rounded-full ring-8 ring-white"></div>
          <div>
            <p className={timeClassName}>{item.time}</p>
            <h3 className={activityClassName}>{item.activity}</h3>
            {item.description && (
              <p className={descriptionClassName}>{item.description}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

interface MentionsProps {
  items: SpecialMention[];
  title: string;
  className?: string;
  titleClassName?: string;
  itemTitleClassName?: string;
  itemNamesClassName?: string;
}
export const SpecialMentionsSection: React.FC<MentionsProps> = ({
  items,
  title,
  className,
  titleClassName,
  itemTitleClassName,
  itemNamesClassName,
}) => (
  <Section
    title={title}
    icon={<SparklesIcon className="w-16 h-16 text-stone-400 mx-auto mb-6" />}
    className={className}
    titleClassName={titleClassName}
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto mt-10">
      {items.map((mention, index) => (
        <div key={index} className="text-center">
          <h3 className={itemTitleClassName}>{mention.title}</h3>
          <p className={itemNamesClassName}>{mention.names.join(", ")}</p>
        </div>
      ))}
    </div>
  </Section>
);

interface GiftRegistryProps {
  url: string;
  message: string;
  buttonText: string;
  className?: string;
  titleClassName?: string;
  messageClassName?: string;
  buttonClassName?: string;
}
export const GiftRegistrySection: React.FC<GiftRegistryProps> = ({
  url,
  message,
  buttonText,
  className,
  titleClassName,
  messageClassName,
  buttonClassName,
}) => (
  <Section
    title="Mesa de Regalos"
    icon={<GiftIcon className="w-16 h-16 text-stone-400 mx-auto mb-6" />}
    className={className}
    titleClassName={titleClassName}
  >
    <div className="max-w-md mx-auto text-center mt-4">
      <p className={messageClassName}>{message}</p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-block mt-8 ${buttonClassName}`}
      >
        {buttonText}
      </a>
    </div>
  </Section>
);

interface GalleryProps {
  urls: string[];
  title?: string;
  className?: string;
  titleClassName?: string;
  imageContainerClassName?: string;
  imageClassName?: string;
}
export const GallerySection: React.FC<GalleryProps> = ({
  urls,
  title = "Galería de Fotos",
  className,
  titleClassName,
  imageContainerClassName,
  imageClassName,
}) => (
  <Section
    title={title}
    icon={<PhotoIcon className="w-16 h-16 text-stone-400 mx-auto mb-6" />}
    className={className}
    titleClassName={titleClassName}
  >
    <div
      className={`grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 ${imageContainerClassName}`}
    >
      {urls.map((url, index) => (
        <div key={index} className="aspect-w-1 aspect-h-1">
          <img
            src={url}
            alt={`Gallery image ${index + 1}`}
            className={`w-full h-full object-cover rounded-lg shadow-md ${imageClassName}`}
          />
        </div>
      ))}
    </div>
  </Section>
);
