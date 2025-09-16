 // src/components/Footer.jsx
 import { GitCommitVertical, Heart, Linkedin } from 'lucide-react';
 export default function Footer() {
       return (
         <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
             <div className="container mx-auto p-8 flex flex-col md:flex-row justify-between items-center gap-6">
                 <p className="text-center text-sm text-slate-500">
                 © {new Date().getFullYear()} SuPrazo Technologies. All Rights Reserved.
                 </p>
                 <div className="flex gap-4">
                     <a href="#" className="text-slate-500 hover:text-indigo-600"><Linkedin/></a>
                     <a href="#" className="text-slate-500 hover:text-indigo-600"><GitCommitVertical/></a>
                 </div>
             </div>
         </footer>
     )
 }