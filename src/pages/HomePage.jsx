import React, { useEffect, useRef, useState } from 'react';
import Header from '../components/user/Header';
import Sidebar from '../components/user/Sidebar';
import Slider from '../components/user/Slider';
import MainContent from '../components/user/MainContent';
import Chatbot from '../components/user/Chatbot';
import Footer from '../components/user/Footer';
import '../styles/home.css';

const HomePage = () => {
    const visitTracked = useRef(false);
    const [activitiesCount, setActivitiesCount] = useState(0);

    useEffect(() => {
        if (visitTracked.current) return;
        visitTracked.current = true;

        fetch('/api/statistics/visit', { method: 'POST' })
            .then(async (response) => {
                if (!response.ok) {
                    throw new Error(`Failed to record visit: ${response.status}`);
                }
                const data = await response.json();
                setActivitiesCount(data.activitiesCount ?? 0);
            })
            .catch((error) => console.error('Failed to record page visit:', error));
    }, []);

    return (
        <div className="home-layout">
            <Header />

            <div className="container main-wrapper">
                <Sidebar className="sidebar-section" />

                <div className="content-section">
                    <Slider />
                    <MainContent />
                </div>
            </div>

            <Footer activitiesCount={activitiesCount} />
            <Chatbot />
        </div>
    );
};

export default HomePage;
