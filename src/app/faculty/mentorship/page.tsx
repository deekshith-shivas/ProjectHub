"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const CONTACTS = [
  { id: 1, name: "Arjun Sharma", project: "AI Disease Predictor", status: "online", unread: 3 },
  { id: 2, name: "Priya Kapoor", project: "SecureDrive IoT", status: "offline", unread: 0 },
  { id: 3, name: "Rohan Miller", project: "EcoTrack", status: "online", unread: 0 },
  { id: 4, name: "Sneha Patel", project: "FinSecure", status: "busy", unread: 1 },
];

export default function MentorshipHubPage() {
  const [activeChat, setActiveChat] = useState(CONTACTS[0]);

  return (
    <div className="h-[calc(100vh-70px)] p-6">
      <div className="max-w-7xl mx-auto h-full flex gap-6">
        
        {/* Sidebar: Contacts & Scheduling */}
        <div className="w-80 flex flex-col gap-6">
          <div className="premium-card flex-1 flex flex-col p-4 overflow-hidden">
            <h3 className="font-bold mb-4 flex items-center justify-between">
              Discussions
              <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                <i className="fas fa-plus text-xs"></i>
              </button>
            </h3>
            <div className="flex-1 overflow-y-auto space-y-2 pr-2">
              {CONTACTS.map(contact => (
                <div 
                  key={contact.id}
                  onClick={() => setActiveChat(contact)}
                  className={`p-3 rounded-xl cursor-pointer transition-all flex items-center gap-3 ${activeChat.id === contact.id ? 'bg-primary/20 border-primary/20 shadow-lg shadow-primary/5' : 'hover:bg-white/5 border-transparent'} border`}
                >
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-xs">
                      {contact.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#050510] ${contact.status === 'online' ? 'bg-emerald-500' : contact.status === 'busy' ? 'bg-amber-500' : 'bg-gray-500'}`}></div>
                  </div>
                  <div className="flex-1 text-sm overflow-hidden">
                    <div className="font-bold truncate">{contact.name}</div>
                    <div className="text-[10px] text-muted-foreground truncate">{contact.project}</div>
                  </div>
                  {contact.unread > 0 && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold">{contact.unread}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="premium-card p-4">
            <h3 className="font-bold mb-4 text-primary"><i className="fas fa-calendar-alt mr-2"></i> Scheduler</h3>
            <div className="space-y-3">
              <div className="text-xs p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <div className="font-bold italic">Today @ 4:30 PM</div>
                <div>IoT Review with Group 7</div>
              </div>
              <button className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-all border border-white/5">
                Book Office Hours
              </button>
            </div>
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col premium-card p-0 overflow-hidden relative">
          {/* Top Bar */}
          <div className="p-4 border-bottom border-white/5 flex justify-between items-center bg-white/[0.02]">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-black">
                {activeChat.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h4 className="font-bold text-sm">{activeChat.name}</h4>
                <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> {activeChat.status}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="w-9 h-9 rounded-lg hover:bg-white/5 flex items-center justify-center transition-colors"><i className="fas fa-phone text-xs"></i></button>
              <button className="w-9 h-9 rounded-lg hover:bg-white/5 flex items-center justify-center transition-colors"><i className="fas fa-video text-xs"></i></button>
              <button className="w-9 h-9 rounded-lg hover:bg-white/5 flex items-center justify-center transition-colors"><i className="fas fa-ellipsis-v text-xs"></i></button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="flex flex-col items-center">
              <span className="text-[10px] uppercase font-bold text-muted-foreground bg-white/5 px-3 py-1 rounded-full mb-8">Friday, April 12</span>
            </div>

            <div className="flex gap-4 max-w-[70%]">
              <div className="flex-1 bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/5">
                <p className="text-sm">Hello Prof! I have updated the database schema for the Edge AI module. Could you please take a look when you have a moment?</p>
                <div className="text-[10px] text-muted-foreground mt-2 text-right">09:42 AM</div>
              </div>
            </div>

            <div className="flex gap-4 max-w-[70%] ml-auto">
              <div className="flex-1 bg-primary p-4 rounded-2xl rounded-tr-none shadow-lg shadow-primary/20">
                <p className="text-sm">Great work Arjun. I noticed you used Prisma migrations correctly. I'll review the performance metrics this afternoon.</p>
                <div className="text-[10px] text-primary-foreground/60 mt-2 text-right">10:15 AM</div>
              </div>
            </div>

            <div className="flex gap-4 max-w-[70%]">
              <div className="flex-1 bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/5">
                <p className="text-sm">Thank you! I also added some mock data for the IoT sensors.</p>
                <div className="text-[10px] text-muted-foreground mt-2 text-right">10:18 AM</div>
              </div>
            </div>
          </div>

          {/* Input Bar */}
          <div className="p-4 border-top border-white/5 bg-white/[0.02]">
            <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10">
              <button className="w-10 h-10 rounded-xl hover:bg-white/10 flex items-center justify-center transition-colors"><i className="fas fa-paperclip text-sm text-muted-foreground"></i></button>
              <input 
                type="text" 
                placeholder={`Message ${activeChat.name.split(' ')[0]}...`}
                className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-muted-foreground"
              />
              <button className="w-10 h-10 rounded-xl hover:bg-white/10 flex items-center justify-center transition-colors"><i className="fas fa-face-smile text-sm text-muted-foreground"></i></button>
              <button className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30 transition-transform active:scale-90">
                <i className="fas fa-paper-plane text-xs"></i>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
