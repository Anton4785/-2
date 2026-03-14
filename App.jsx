import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';

function App() {
    return (
        <div className="min-h-screen">
            <Hero />
            <Services />
            <Team />
            <Testimonials />
            <ContactForm />
        </div>
    );
}

export default App;
