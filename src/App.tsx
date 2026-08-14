import React, { useState, useEffect } from 'react';
import {
  ConsultationRecord,
  Quotation,
  BookingConfirmation,
  BusinessProfile,
  ViewTab,
} from './types';
import {
  getStoredConsultations,
  saveConsultations,
  getStoredQuotations,
  saveQuotations,
  getStoredBookings,
  saveBookings,
  getStoredProfile,
  saveProfile,
} from './utils/storage';
import { Header } from './components/Header';
import { ConsultationList } from './components/ConsultationList';
import { ConsultationForm } from './components/ConsultationForm';
import { ConsultationSummaryModal } from './components/ConsultationSummaryModal';
import { QuotationBuilder } from './components/QuotationBuilder';
import { BookingBuilder } from './components/BookingBuilder';
import { DocumentsListView } from './components/DocumentsListView';
import { ProfileModal } from './components/ProfileModal';

export default function App() {
  // Persistence state
  const [consultations, setConsultations] = useState<ConsultationRecord[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [bookings, setBookings] = useState<BookingConfirmation[]>([]);
  const [profile, setProfile] = useState<BusinessProfile>(getStoredProfile);

  // Navigation & Active workflow states
  const [currentTab, setCurrentTab] = useState<ViewTab>('consultations');
  const [activeConsultationForEdit, setActiveConsultationForEdit] = useState<ConsultationRecord | null>(null);
  const [activeConsultationForSummary, setActiveConsultationForSummary] = useState<ConsultationRecord | null>(null);
  
  const [activeQuotationForEdit, setActiveQuotationForEdit] = useState<Quotation | null>(null);
  const [selectedConsultationForQuotation, setSelectedConsultationForQuotation] = useState<ConsultationRecord | null>(null);

  const [activeBookingForEdit, setActiveBookingForEdit] = useState<BookingConfirmation | null>(null);
  const [selectedConsultationForBooking, setSelectedConsultationForBooking] = useState<ConsultationRecord | null>(null);

  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Initial load
  useEffect(() => {
    setConsultations(getStoredConsultations());
    setQuotations(getStoredQuotations());
    setBookings(getStoredBookings());
    setProfile(getStoredProfile());
  }, []);

  // Update handlers
  const handleSaveConsultation = (
    savedRecord: ConsultationRecord,
    nextAction: 'view_summary' | 'create_quotation' | 'create_booking' = 'view_summary'
  ) => {
    const existingIndex = consultations.findIndex((c) => c.id === savedRecord.id);
    let updatedList: ConsultationRecord[];
    if (existingIndex >= 0) {
      updatedList = consultations.map((c) => (c.id === savedRecord.id ? savedRecord : c));
    } else {
      updatedList = [savedRecord, ...consultations];
    }
    setConsultations(updatedList);
    saveConsultations(updatedList);
    setActiveConsultationForEdit(null);

    if (nextAction === 'view_summary') {
      setActiveConsultationForSummary(savedRecord);
      setCurrentTab('consultations');
    } else if (nextAction === 'create_quotation') {
      setSelectedConsultationForQuotation(savedRecord);
      setActiveQuotationForEdit(null);
      setCurrentTab('new-quotation');
    } else if (nextAction === 'create_booking') {
      setSelectedConsultationForBooking(savedRecord);
      setActiveBookingForEdit(null);
      setCurrentTab('new-booking');
    }
  };

  const handleDeleteConsultation = (id: string) => {
    const updated = consultations.filter((c) => c.id !== id);
    setConsultations(updated);
    saveConsultations(updated);
  };

  const handleSaveQuotation = (quotation: Quotation) => {
    const existingIndex = quotations.findIndex((q) => q.id === quotation.id);
    let updatedList: Quotation[];
    if (existingIndex >= 0) {
      updatedList = quotations.map((q) => (q.id === quotation.id ? quotation : q));
    } else {
      updatedList = [quotation, ...quotations];
    }
    setQuotations(updatedList);
    saveQuotations(updatedList);

    // Also update parent consultation status if linked
    if (quotation.consultationId) {
      const updatedConsults = consultations.map((c) =>
        c.id === quotation.consultationId ? { ...c, status: '견적작성' as const } : c
      );
      setConsultations(updatedConsults);
      saveConsultations(updatedConsults);
    }
  };

  const handleDeleteQuotation = (id: string) => {
    const updated = quotations.filter((q) => q.id !== id);
    setQuotations(updated);
    saveQuotations(updated);
  };

  const handleSaveBooking = (booking: BookingConfirmation) => {
    const existingIndex = bookings.findIndex((b) => b.id === booking.id);
    let updatedList: BookingConfirmation[];
    if (existingIndex >= 0) {
      updatedList = bookings.map((b) => (b.id === booking.id ? booking : b));
    } else {
      updatedList = [booking, ...bookings];
    }
    setBookings(updatedList);
    saveBookings(updatedList);

    // Also update parent consultation status if linked
    if (booking.consultationId) {
      const updatedConsults = consultations.map((c) =>
        c.id === booking.consultationId ? { ...c, status: '예약완료' as const } : c
      );
      setConsultations(updatedConsults);
      saveConsultations(updatedConsults);
    }
  };

  const handleDeleteBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    saveBookings(updated);
  };

  const handleSaveProfile = (updatedProfile: BusinessProfile) => {
    setProfile(updatedProfile);
    saveProfile(updatedProfile);
  };

  // Quick Action routing
  const handleStartNewConsultation = () => {
    setActiveConsultationForEdit(null);
    setCurrentTab('new-consultation');
  };

  const handleEditConsultation = (record: ConsultationRecord) => {
    setActiveConsultationForEdit(record);
    setActiveConsultationForSummary(null);
    setCurrentTab('new-consultation');
  };

  const handleCreateQuotationFromConsultation = (record: ConsultationRecord) => {
    setSelectedConsultationForQuotation(record);
    setActiveQuotationForEdit(null);
    setCurrentTab('new-quotation');
  };

  const handleCreateBookingFromConsultation = (record: ConsultationRecord) => {
    setSelectedConsultationForBooking(record);
    setActiveBookingForEdit(null);
    setCurrentTab('new-booking');
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col selection:bg-neutral-900 selection:text-white">
      {/* Top Header & Navigation */}
      <Header
        currentTab={currentTab}
        onTabChange={(tab) => {
          if (tab === 'new-consultation') {
            setActiveConsultationForEdit(null);
          } else if (tab === 'new-quotation') {
            setActiveQuotationForEdit(null);
            setSelectedConsultationForQuotation(null);
          } else if (tab === 'new-booking') {
            setActiveBookingForEdit(null);
            setSelectedConsultationForBooking(null);
          }
          setCurrentTab(tab);
        }}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        profile={profile}
        consultationCount={consultations.length}
        quotationCount={quotations.length}
        bookingCount={bookings.length}
      />

      {/* Main View Area */}
      <main className="flex-1 pb-16">
        {/* Tab 1: Consultations List */}
        {currentTab === 'consultations' && (
          <ConsultationList
            consultations={consultations}
            onSelectRecord={(record) => setActiveConsultationForSummary(record)}
            onNewConsultation={handleStartNewConsultation}
            onCreateQuotation={handleCreateQuotationFromConsultation}
            onCreateBooking={handleCreateBookingFromConsultation}
          />
        )}

        {/* Tab 2: New / Edit Consultation Form */}
        {currentTab === 'new-consultation' && (
          <ConsultationForm
            initialData={activeConsultationForEdit}
            onSave={handleSaveConsultation}
            onCancel={() => {
              setActiveConsultationForEdit(null);
              setCurrentTab('consultations');
            }}
          />
        )}

        {/* Tab 3: Quotations List */}
        {currentTab === 'quotations' && (
          <DocumentsListView
            type="quotations"
            quotations={quotations}
            bookings={bookings}
            onNewQuotation={() => {
              setActiveQuotationForEdit(null);
              setSelectedConsultationForQuotation(null);
              setCurrentTab('new-quotation');
            }}
            onNewBooking={() => {
              setActiveBookingForEdit(null);
              setSelectedConsultationForBooking(null);
              setCurrentTab('new-booking');
            }}
            onSelectQuotation={(q) => {
              setActiveQuotationForEdit(q);
              setSelectedConsultationForQuotation(null);
              setCurrentTab('new-quotation');
            }}
            onSelectBooking={(b) => {
              setActiveBookingForEdit(b);
              setSelectedConsultationForBooking(null);
              setCurrentTab('new-booking');
            }}
            onDeleteQuotation={handleDeleteQuotation}
            onDeleteBooking={handleDeleteBooking}
          />
        )}

        {/* Tab 4: Quotation Builder / Editor / PDF View */}
        {currentTab === 'new-quotation' && (
          <QuotationBuilder
            initialQuotation={activeQuotationForEdit}
            consultationRecord={selectedConsultationForQuotation}
            profile={profile}
            onSave={(q) => {
              handleSaveQuotation(q);
            }}
            onCancel={() => {
              setActiveQuotationForEdit(null);
              setSelectedConsultationForQuotation(null);
              setCurrentTab('quotations');
            }}
          />
        )}

        {/* Tab 5: Bookings List */}
        {currentTab === 'bookings' && (
          <DocumentsListView
            type="bookings"
            quotations={quotations}
            bookings={bookings}
            onNewQuotation={() => {
              setActiveQuotationForEdit(null);
              setSelectedConsultationForQuotation(null);
              setCurrentTab('new-quotation');
            }}
            onNewBooking={() => {
              setActiveBookingForEdit(null);
              setSelectedConsultationForBooking(null);
              setCurrentTab('new-booking');
            }}
            onSelectQuotation={(q) => {
              setActiveQuotationForEdit(q);
              setSelectedConsultationForQuotation(null);
              setCurrentTab('new-quotation');
            }}
            onSelectBooking={(b) => {
              setActiveBookingForEdit(b);
              setSelectedConsultationForBooking(null);
              setCurrentTab('new-booking');
            }}
            onDeleteQuotation={handleDeleteQuotation}
            onDeleteBooking={handleDeleteBooking}
          />
        )}

        {/* Tab 6: Booking Confirmation Builder / Editor / PDF View */}
        {currentTab === 'new-booking' && (
          <BookingBuilder
            initialBooking={activeBookingForEdit}
            consultationRecord={selectedConsultationForBooking}
            profile={profile}
            onSave={(b) => {
              handleSaveBooking(b);
            }}
            onCancel={() => {
              setActiveBookingForEdit(null);
              setSelectedConsultationForBooking(null);
              setCurrentTab('bookings');
            }}
          />
        )}
      </main>

      {/* Consultation 7-Point Structured Summary Modal */}
      <ConsultationSummaryModal
        isOpen={activeConsultationForSummary !== null}
        onClose={() => setActiveConsultationForSummary(null)}
        record={activeConsultationForSummary}
        onEdit={handleEditConsultation}
        onDelete={handleDeleteConsultation}
        onCreateQuotation={handleCreateQuotationFromConsultation}
        onCreateBooking={handleCreateBookingFromConsultation}
      />

      {/* Studio Profile Configuration Modal */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profile={profile}
        onSave={handleSaveProfile}
      />
    </div>
  );
}
