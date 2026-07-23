import React, { createContext, useContext, useState, useEffect } from 'react';
import { eGovApiService } from '../services/egovApi';

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [profile, setProfile] = useState({
    firstName: 'JUAN',
    lastName: 'DELA CRUZ',
    fullName: 'JUAN D.',
    birthDate: '1990-01-01',
    egovId: 'EG-9981-221',
    photoUrl: null,
    mobileNumber: null,
    loading: true
  });

  useEffect(() => {
    // Fetch profile once when the app mounts
    eGovApiService.getSsoProfile('DEMO_ACCESS_TOKEN')
      .then(res => {
        if (res && res.citizen) {
           setProfile({
             firstName: res.citizen.firstName,
             lastName: res.citizen.lastName,
             fullName: res.citizen.firstName ? `${res.citizen.firstName} ${res.citizen.lastName?.charAt(0)}.` : 'JUAN D.',
             birthDate: res.citizen.birthDate || '1990-01-01',
             egovId: res.citizen.egovId || 'EG-9981-221',
             photoUrl: res.citizen.photoUrl || null,
             mobileNumber: res.citizen.mobileNumber || null,
             loading: false
           });
        }
      })
      .catch(err => {
        console.error("Global Profile Fetch Error", err);
        setProfile(prev => ({ ...prev, loading: false }));
      });
  }, []);

  return (
    <UserContext.Provider value={{ profile }}>
      {children}
    </UserContext.Provider>
  );
};
