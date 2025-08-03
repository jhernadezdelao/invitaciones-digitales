
import { useState, useEffect, useCallback } from 'react';
import { InvitationDetails, Guest, RsvpStatus } from '../types';
import { db } from '../config/firebase'; // Importa la instancia de Firestore
import { collection, doc, getDoc, getDocs, query, where, updateDoc, addDoc, serverTimestamp } from 'firebase/firestore';

export const useInvitationData = () => {
  // El estado local ahora puede ser usado para cachear o manejar datos de la UI,
  // pero la fuente de verdad será Firestore.
  const [invitations, setInvitations] = useState<InvitationDetails[]>([]);
  const [guests, setGuests] = useState<Guest[]>([]);

  // --- Funciones de Lectura ---

  const getInvitationById = useCallback(async (id: string): Promise<InvitationDetails | undefined> => {
    try {
      const docRef = doc(db, 'invitations', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        // Combina el ID del documento con los datos
        return { id: docSnap.id, ...docSnap.data() } as InvitationDetails;
      } else {
        console.log("No such invitation!");
        return undefined;
      }
    } catch (error) {
      console.error("Error getting invitation: ", error);
      return undefined;
    }
  }, []);

  const getGuestsByInvitationId = useCallback(async (invitationId: string): Promise<Guest[]> => {
    try {
      const q = query(collection(db, 'guests'), where('invitationId', '==', invitationId));
      const querySnapshot = await getDocs(q);
      const guestsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Guest));
      setGuests(guestsData); // Actualiza el estado local si es necesario
      return guestsData;
    } catch (error) {
      console.error("Error getting guests: ", error);
      return [];
    }
  }, []);
  
  // --- Funciones de Escritura ---

  const createInvitation = useCallback(async (newInvitationData: Omit<InvitationDetails, 'id'>) => {
    try {
      const docRef = await addDoc(collection(db, 'invitations'), {
        ...newInvitationData,
        createdAt: serverTimestamp() // Añade una marca de tiempo del servidor
      });
      console.log("Invitation created with ID: ", docRef.id);
      return docRef.id;
    } catch (error) {
      console.error("Error creating invitation: ", error);
      return undefined;
    }
  }, []);

  const updateInvitation = useCallback(async (invitationId: string, updatedData: Partial<InvitationDetails>) => {
    try {
      const docRef = doc(db, 'invitations', invitationId);
      await updateDoc(docRef, updatedData);
      console.log("Invitation updated successfully");
    } catch (error) {
      console.error("Error updating invitation: ", error);
    }
  }, []);

  const updateGuestRsvp = useCallback(async (guestId: string, status: RsvpStatus, attendees: number, message?: string) => {
    try {
      const docRef = doc(db, 'guests', guestId);
      await updateDoc(docRef, {
        rsvpStatus: status,
        attendees: attendees,
        message: message || ''
      });
      console.log("Guest RSVP updated successfully");
    } catch (error) {
      console.error("Error updating guest RSVP: ", error);
    }
  }, []);

  // Esta función puede ser usada para cargar todas las invitaciones en un dashboard, por ejemplo.
  const getAllInvitations = useCallback(async () => {
    try {
        const querySnapshot = await getDocs(collection(db, "invitations"));
        const invitationsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as InvitationDetails));
        setInvitations(invitationsData);
    } catch (error) {
        console.error("Error getting all invitations: ", error);
    }
  }, []);


  return { 
    invitations, 
    getInvitationById, 
    getGuestsByInvitationId, 
    updateInvitation, 
    createInvitation, 
    updateGuestRsvp,
    getAllInvitations 
  };
};
