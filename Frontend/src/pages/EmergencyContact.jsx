import React from 'react';
import { ArrowLeft, Phone, Mail, ShieldAlert, HeartPulse } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EmergencyContact = () => {
  const navigate = useNavigate();

  const contacts = [
    {
      role: "Campus Security (24/7)",
      name: "Officer Bhuvan VR",
      phone: "+91 9080782314",
      email: "bhuvan@campus.edu",
      icon: ShieldAlert,
      color: "text-red-600",
      bg: "bg-red-100"
    },
    {
      role: "Medical Emergency",
      name: "Campus Health Center",
      phone: "+1 (555) 911-0002",
      email: "health@campus.edu",
      icon: HeartPulse,
      color: "text-rose-600",
      bg: "bg-rose-100"
    },
    {
      role: "Facility Management",
      name: "Maintenance Desk",
      phone: "+1 (555) 123-4567",
      email: "maintenance@campus.edu",
      icon: Phone,
      color: "text-amber-600",
      bg: "bg-amber-100"
    },
    {
      role: "Student Dean",
      name: "Dr. Sarah Johnson",
      phone: "+1 (555) 987-6543",
      email: "dean@campus.edu",
      icon: Mail,
      color: "text-blue-600",
      bg: "bg-blue-100"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-red-600">
          <button onClick={() => navigate('/dashboard')} className="text-red-100 hover:text-white transition flex items-center font-medium">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back to Dashboard
          </button>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-6 h-6" /> Emergency Contacts
          </h2>
          <div className="w-32"></div> {/* Spacer */}
        </div>

        <div className="p-8">
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            If you are experiencing an immediate threat to life or property, please call 911 immediately. For campus-specific emergencies, contact the relevant faculty or staff below.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contacts.map((contact, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4">
                <div className={`p-4 rounded-xl ${contact.bg} ${contact.color}`}>
                  <contact.icon className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{contact.role}</h3>
                  <p className="text-sm font-medium text-gray-700 mb-3">{contact.name}</p>

                  <div className="space-y-2">
                    <a href={`tel:${contact.phone}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-indigo-600 transition-colors">
                      <Phone className="w-4 h-4" /> {contact.phone}
                    </a>
                    <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-indigo-600 transition-colors">
                      <Mail className="w-4 h-4" /> {contact.email}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyContact;
