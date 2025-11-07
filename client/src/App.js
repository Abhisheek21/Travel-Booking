import { useCallback, useMemo, useState } from 'react';
import './App.css';

const TRIP_DATA = {
  domestic: {
    label: 'India',
    description: 'Curated getaways across India with transport and stay bundled in INR.',
    transports: {
      bus: {
        label: 'Luxury Bus',
        baseFare: 1800,
        duration: '8 – 12 hrs',
        highlights: ['Panoramic seating', 'On-board meals', 'Last-mile transfers'],
        rooms: [
          {
            name: 'Heritage Haveli Stay',
            location: 'Jaipur, Rajasthan',
            pricePerNight: 3200,
            amenities: ['Breakfast included', 'Pool access', 'Guided city tour']
          },
          {
            name: 'Backwater Boutique Villa',
            location: 'Alleppey, Kerala',
            pricePerNight: 4100,
            amenities: ['Houseboat cruise', 'Ayurvedic spa discount']
          },
          {
            name: 'Mountain View Homestay',
            location: 'Manali, Himachal',
            pricePerNight: 2800,
            amenities: ['Bonfire evenings', 'Local cuisine workshop']
          }
        ]
      },
      train: {
        label: 'Executive Train',
        baseFare: 2450,
        duration: '6 – 10 hrs',
        highlights: ['Private berth', 'Chef-curated meals', 'Station lounge access'],
        rooms: [
          {
            name: 'Lakeside Resort',
            location: 'Udaipur, Rajasthan',
            pricePerNight: 5400,
            amenities: ['Lake view rooms', 'Cultural performances']
          },
          {
            name: 'Tea Estate Bungalow',
            location: 'Darjeeling, West Bengal',
            pricePerNight: 4600,
            amenities: ['Sunrise trek', 'Tea tasting ceremony']
          },
          {
            name: 'City Chic Hotel',
            location: 'Bengaluru, Karnataka',
            pricePerNight: 3800,
            amenities: ['Work-friendly suites', 'Sky lounge bar']
          }
        ]
      },
      aeroplane: {
        label: 'Premium Flight',
        baseFare: 5200,
        duration: '1.5 – 3 hrs',
        highlights: ['Priority check-in', 'Extra baggage', 'Flexible rescheduling'],
        rooms: [
          {
            name: 'Beachside Retreat',
            location: 'Goa',
            pricePerNight: 6200,
            amenities: ['Private beach', 'Sunset cruise']
          },
          {
            name: 'Royal Palace Suite',
            location: 'Jodhpur, Rajasthan',
            pricePerNight: 8800,
            amenities: ['Private concierge', 'Desert safari']
          },
          {
            name: 'Wellness Eco Lodge',
            location: 'Rishikesh, Uttarakhand',
            pricePerNight: 5600,
            amenities: ['Ganga aarti seating', 'Daily yoga sessions']
          }
        ]
      }
    }
  },
  international: {
    label: 'International',
    description: 'Passport-ready adventures with INR pricing for seamless planning.',
    transports: {
      bus: {
        label: 'Cross-border Coach',
        baseFare: 7900,
        duration: '12 – 18 hrs',
        highlights: ['Immigration assistance', 'Wi-Fi enabled', 'Local SIM support'],
        rooms: [
          {
            name: 'Cultural Capsule Hotel',
            location: 'Singapore',
            pricePerNight: 9200,
            amenities: ['Night safari add-on', 'Infinity pool access']
          },
          {
            name: 'City Centre Loft',
            location: 'Kathmandu, Nepal',
            pricePerNight: 6100,
            amenities: ['Guided hikes', 'Breakfast buffet']
          },
          {
            name: 'Art District Studio',
            location: 'Colombo, Sri Lanka',
            pricePerNight: 6800,
            amenities: ['Tea trail tour', 'Airport shuttle']
          }
        ]
      },
      train: {
        label: 'Transnational Rail',
        baseFare: 11200,
        duration: '10 – 20 hrs',
        highlights: ['Panoramic coach', 'Onboard visa desk', 'Sleeper suites'],
        rooms: [
          {
            name: 'Alpine Chalet',
            location: 'Interlaken, Switzerland',
            pricePerNight: 19800,
            amenities: ['Cable car pass', 'Heated infinity pool']
          },
          {
            name: 'Nordic Design Hotel',
            location: 'Copenhagen, Denmark',
            pricePerNight: 17400,
            amenities: ['Bike rentals', 'Organic breakfast']
          },
          {
            name: 'Riverside Ryokan',
            location: 'Kyoto, Japan',
            pricePerNight: 21600,
            amenities: ['Onsen access', 'Kaiseki dinner']
          }
        ]
      },
      aeroplane: {
        label: 'Global Flight',
        baseFare: 25400,
        duration: '4 – 14 hrs',
        highlights: ['Flatbed upgrade options', 'Lounge access', 'Dedicated travel concierge'],
        rooms: [
          {
            name: 'Skyline Penthouse',
            location: 'Dubai, UAE',
            pricePerNight: 28400,
            amenities: ['Burj Khalifa view', 'Chauffeur service']
          },
          {
            name: 'Central Park Residence',
            location: 'New York, USA',
            pricePerNight: 35600,
            amenities: ['Broadway tickets', 'Breakfast in bed']
          },
          {
            name: 'Harbourfront Retreat',
            location: 'Sydney, Australia',
            pricePerNight: 32200,
            amenities: ['Harbour cruise', 'Wildlife park pass']
          }
        ]
      }
    }
  }
};

const AREA_CONFIG = {
  chennai: {
    label: 'Chennai',
    group: 'domestic',
    description: 'Coastal city escapes with curated experiences in and around Chennai.'
  },
  delhi: {
    label: 'Delhi',
    group: 'domestic',
    description: 'Historic capital getaways featuring culture, cuisine, and quick weekend plans.'
  },
  mumbai: {
    label: 'Mumbai',
    group: 'domestic',
    description: 'City lights, breezy sea views, and premium stays around India’s financial hub.'
  },
  goa: {
    label: 'Goa',
    group: 'domestic',
    description: 'Beach-town retreats with curated adventures across North and South Goa.'
  },
  australia: {
    label: 'Australia',
    group: 'international',
    description: 'Australian highlights packaged with INR convenience and coastal adventures.'
  },
  paris: {
    label: 'Paris',
    group: 'international',
    description: 'Romantic Parisian escapes with art, gastronomy, and skyline views.'
  },
  uk: {
    label: 'UK',
    group: 'international',
    description: 'Curated British itineraries covering classics across England and beyond.'
  },
  usa: {
    label: 'USA',
    group: 'international',
    description: 'Stateside adventures mixing iconic cities with hand-picked excursions.'
  }
};

const AREA_ORDER = ['chennai', 'delhi', 'mumbai', 'goa', 'australia', 'paris', 'uk', 'usa'];

const AREA_OVERRIDES = {
  chennai: {
    transports: {
      bus: {
        rooms: [
          {
            name: 'Marina Heritage Villa',
            location: 'Mylapore, Chennai',
            pricePerNight: 3500,
            amenities: ['Traditional breakfast', 'Guided city walk']
          },
          {
            name: 'Tech Park Suites',
            location: 'OMR, Chennai',
            pricePerNight: 4200,
            amenities: ['Airport shuttle', 'Business lounge access']
          },
          {
            name: 'Mahabalipuram Beach Resort',
            location: 'Mahabalipuram, Tamil Nadu',
            pricePerNight: 4800,
            amenities: ['Private beach', 'Heritage tour']
          }
        ]
      },
      train: {
        rooms: [
          {
            name: 'Fort City Boutique',
            location: 'Egmore, Chennai',
            pricePerNight: 3900,
            amenities: ['Breakfast included', 'Metro day pass']
          },
          {
            name: 'Temple Trails Inn',
            location: 'Kanchipuram, Tamil Nadu',
            pricePerNight: 3600,
            amenities: ['Temple darshan slots', 'Cultural evening']
          },
          {
            name: 'Bay Breeze Hotel',
            location: 'ECR, Chennai',
            pricePerNight: 4300,
            amenities: ['Sea-view rooms', 'Cycling tour']
          }
        ]
      },
      aeroplane: {
        rooms: [
          {
            name: 'Skyline Bay View',
            location: 'Guindy, Chennai',
            pricePerNight: 6200,
            amenities: ['Club lounge', 'Airport fast track']
          },
          {
            name: 'Cholamandala Retreat',
            location: 'Covelong, Tamil Nadu',
            pricePerNight: 6800,
            amenities: ['Spa access', 'Surf lessons']
          },
          {
            name: 'IT Corridor Executive Stay',
            location: 'Siruseri, Chennai',
            pricePerNight: 5900,
            amenities: ['Work suites', 'City transfers']
          }
        ]
      }
    }
  },
  delhi: {
    transports: {
      bus: {
        rooms: [
          {
            name: 'Heritage Connaught Hotel',
            location: 'Connaught Place, Delhi',
            pricePerNight: 4100,
            amenities: ['Walking heritage tour', 'High-tea vouchers']
          },
          {
            name: 'Aerocity Transit Suites',
            location: 'Aerocity, Delhi',
            pricePerNight: 4500,
            amenities: ['24/7 transfers', 'Wellness centre access']
          },
          {
            name: 'Noida Riverside Residence',
            location: 'Noida, NCR',
            pricePerNight: 3700,
            amenities: ['City shuttle', 'Breakfast spread']
          }
        ]
      },
      train: {
        rooms: [
          {
            name: 'Old Delhi Haveli',
            location: 'Chandni Chowk, Delhi',
            pricePerNight: 4300,
            amenities: ['Cooking class', 'Rickshaw tour']
          },
          {
            name: 'Gurugram Skyline Stay',
            location: 'Gurugram, NCR',
            pricePerNight: 5200,
            amenities: ['Infinity pool', 'Business desk']
          },
          {
            name: 'South Delhi Garden Villa',
            location: 'Hauz Khas, Delhi',
            pricePerNight: 4800,
            amenities: ['Art walk', 'Complimentary brunch']
          }
        ]
      },
      aeroplane: {
        rooms: [
          {
            name: 'Lutyens Luxury Manor',
            location: 'Central Vista, Delhi',
            pricePerNight: 9200,
            amenities: ['Private butler', 'City chauffeur']
          },
          {
            name: 'Palace Vista Suites',
            location: 'Dwarka, Delhi',
            pricePerNight: 7800,
            amenities: ['Club access', 'Spa credits']
          },
          {
            name: 'Yamuna Riverside Retreat',
            location: 'Greater Noida, NCR',
            pricePerNight: 8500,
            amenities: ['River cruise', 'Golf course access']
          }
        ]
      }
    }
  },
  mumbai: {
    transports: {
      bus: {
        rooms: [
          {
            name: 'Marine Drive Boutique',
            location: 'Marine Drive, Mumbai',
            pricePerNight: 5400,
            amenities: ['Sunset lounge', 'Sea-facing rooms']
          },
          {
            name: 'Bandra Art Loft',
            location: 'Bandra, Mumbai',
            pricePerNight: 5200,
            amenities: ['Rooftop cafe', 'Art district tour']
          },
          {
            name: 'Navi Mumbai Business Hotel',
            location: 'Vashi, Mumbai',
            pricePerNight: 3900,
            amenities: ['Co-working space', 'Express breakfast']
          }
        ]
      },
      train: {
        rooms: [
          {
            name: 'Colaba Heritage Stay',
            location: 'Colaba, Mumbai',
            pricePerNight: 5600,
            amenities: ['Gateway of India tour', 'High-tea']
          },
          {
            name: 'Thane Skyline Residences',
            location: 'Thane, Mumbai',
            pricePerNight: 4400,
            amenities: ['Sky lounge', 'Fitness studio']
          },
          {
            name: 'Powai Lakefront Retreat',
            location: 'Powai, Mumbai',
            pricePerNight: 6000,
            amenities: ['Kayaking experience', 'Nature trails']
          }
        ]
      },
      aeroplane: {
        rooms: [
          {
            name: 'Juhu Beachfront Villa',
            location: 'Juhu, Mumbai',
            pricePerNight: 8400,
            amenities: ['Private cabana', 'Sunset cruise']
          },
          {
            name: 'BKC Executive Suites',
            location: 'Bandra Kurla Complex, Mumbai',
            pricePerNight: 9100,
            amenities: ['Club lounge', 'Airport limousine']
          },
          {
            name: 'South Mumbai Royale',
            location: 'Malabar Hill, Mumbai',
            pricePerNight: 9900,
            amenities: ['Butler service', 'Fine dining dinner']
          }
        ]
      }
    }
  },
  goa: {
    transports: {
      bus: {
        rooms: [
          {
            name: 'Panaji Riverfront Hotel',
            location: 'Panaji, Goa',
            pricePerNight: 4200,
            amenities: ['River cruise', 'Breakfast buffet']
          },
          {
            name: 'Anjuna Cliff Resort',
            location: 'Anjuna, Goa',
            pricePerNight: 4600,
            amenities: ['Beach shuttles', 'Live music nights']
          },
          {
            name: 'Margao Heritage Inn',
            location: 'Margao, Goa',
            pricePerNight: 3800,
            amenities: ['Heritage trail', 'Pool access']
          }
        ]
      },
      train: {
        rooms: [
          {
            name: 'Candolim Beach Suites',
            location: 'Candolim, Goa',
            pricePerNight: 5200,
            amenities: ['Beach loungers', 'Spa discount']
          },
          {
            name: 'Old Goa Casa',
            location: 'Velha Goa, Goa',
            pricePerNight: 4900,
            amenities: ['Church tour', 'Local breakfast']
          },
          {
            name: 'South Goa Wellness Retreat',
            location: 'Palolem, Goa',
            pricePerNight: 6100,
            amenities: ['Yoga sessions', 'Water sports']
          }
        ]
      },
      aeroplane: {
        rooms: [
          {
            name: 'Calangute Luxury Resort',
            location: 'Calangute, Goa',
            pricePerNight: 7200,
            amenities: ['Infinity pool', 'Private cab service']
          },
          {
            name: 'Colva Sands Villa',
            location: 'Colva, Goa',
            pricePerNight: 6800,
            amenities: ['Butler on call', 'Sunset cruise']
          },
          {
            name: 'Arambol Cliffside Haven',
            location: 'Arambol, Goa',
            pricePerNight: 7600,
            amenities: ['Clifftop yoga', 'Chef’s tasting menu']
          }
        ]
      }
    }
  },
  australia: {
    transports: {
      bus: {
        rooms: [
          {
            name: 'Sydney Harbour Hostel',
            location: 'Sydney, Australia',
            pricePerNight: 16800,
            amenities: ['Harbour cruise', 'Breakfast bar']
          },
          {
            name: 'Melbourne Art District Stay',
            location: 'Melbourne, Australia',
            pricePerNight: 15200,
            amenities: ['Gallery passes', 'City tram card']
          },
          {
            name: 'Gold Coast Beach Lodge',
            location: 'Gold Coast, Australia',
            pricePerNight: 14600,
            amenities: ['Surf lessons', 'Theme park tickets']
          }
        ]
      },
      train: {
        rooms: [
          {
            name: 'Blue Mountains Chalet',
            location: 'Katoomba, Australia',
            pricePerNight: 18800,
            amenities: ['Scenic world pass', 'Breakfast hamper']
          },
          {
            name: 'Great Ocean Road Retreat',
            location: 'Victoria, Australia',
            pricePerNight: 19400,
            amenities: ['Coastline drive', 'Chef-curated dinner']
          },
          {
            name: 'Canberra Lakeside Suites',
            location: 'Canberra, Australia',
            pricePerNight: 17200,
            amenities: ['Museum tickets', 'Complimentary bikes']
          }
        ]
      },
      aeroplane: {
        rooms: [
          {
            name: 'Sydney Opera Residences',
            location: 'Sydney, Australia',
            pricePerNight: 31200,
            amenities: ['Opera house tour', 'Harbour yacht ride']
          },
          {
            name: 'Brisbane Riverfront Penthouse',
            location: 'Brisbane, Australia',
            pricePerNight: 29800,
            amenities: ['River dinner cruise', 'Private transfers']
          },
          {
            name: 'Perth Sunset Villa',
            location: 'Perth, Australia',
            pricePerNight: 28400,
            amenities: ['Sunset picnic', 'Wine tasting']
          }
        ]
      }
    }
  },
  paris: {
    transports: {
      bus: {
        rooms: [
          {
            name: 'Seine Riverside Lodge',
            location: 'Paris, France',
            pricePerNight: 17600,
            amenities: ['Seine cruise', 'Breakfast basket']
          },
          {
            name: 'Montmartre Artist Loft',
            location: 'Paris, France',
            pricePerNight: 18400,
            amenities: ['Art walk', 'Wine and cheese evening']
          },
          {
            name: 'Versailles Garden Manor',
            location: 'Versailles, France',
            pricePerNight: 19800,
            amenities: ['Palace entry', 'Garden picnic']
          }
        ]
      },
      train: {
        rooms: [
          {
            name: 'Left Bank Literary Hotel',
            location: 'Saint-Germain, Paris',
            pricePerNight: 20600,
            amenities: ['Bookstore vouchers', 'Cafe tastings']
          },
          {
            name: 'Louvre Courtyard Suites',
            location: '1st Arrondissement, Paris',
            pricePerNight: 21800,
            amenities: ['Museum pass', 'Private guide']
          },
          {
            name: 'Champagne Country Retreat',
            location: 'Reims, France',
            pricePerNight: 22400,
            amenities: ['Champagne tastings', 'Vineyard tour']
          }
        ]
      },
      aeroplane: {
        rooms: [
          {
            name: 'Eiffel View Grand Suite',
            location: 'Paris, France',
            pricePerNight: 34200,
            amenities: ['Eiffel dinner', 'Private chauffeur']
          },
          {
            name: 'Riviera Luxury Residence',
            location: 'Nice, France',
            pricePerNight: 33600,
            amenities: ['Helicopter transfer', 'Beach cabanas']
          },
          {
            name: 'Provence Lavender Estate',
            location: 'Gordes, France',
            pricePerNight: 32800,
            amenities: ['Lavender spa', 'Wine pairing dinner']
          }
        ]
      }
    }
  },
  uk: {
    transports: {
      bus: {
        rooms: [
          {
            name: 'Thames Riverside Hotel',
            location: 'London, UK',
            pricePerNight: 18900,
            amenities: ['River cruise', 'Afternoon tea']
          },
          {
            name: 'Edinburgh Royal Apartments',
            location: 'Edinburgh, UK',
            pricePerNight: 17400,
            amenities: ['Castle tour', 'Whisky tasting']
          },
          {
            name: 'Lake District Cottage',
            location: 'Windermere, UK',
            pricePerNight: 16200,
            amenities: ['Guided hikes', 'Breakfast hamper']
          }
        ]
      },
      train: {
        rooms: [
          {
            name: 'London Heritage Suites',
            location: 'London, UK',
            pricePerNight: 20400,
            amenities: ['Theatre tickets', 'Chauffeur transfers']
          },
          {
            name: 'Cotswolds Boutique Inn',
            location: 'Cotswolds, UK',
            pricePerNight: 19800,
            amenities: ['Countryside tour', 'Farm-to-table dinner']
          },
          {
            name: 'Scottish Highlands Lodge',
            location: 'Inverness, UK',
            pricePerNight: 21200,
            amenities: ['Loch cruise', 'Whisky distillery visit']
          }
        ]
      },
      aeroplane: {
        rooms: [
          {
            name: 'Mayfair Penthouse',
            location: 'London, UK',
            pricePerNight: 33800,
            amenities: ['Chauffeured car', 'Michelin dinner']
          },
          {
            name: 'Royal Mile Residence',
            location: 'Edinburgh, UK',
            pricePerNight: 32200,
            amenities: ['Castle suite tour', 'Private guide']
          },
          {
            name: 'Belfast Harbourfront Villa',
            location: 'Belfast, UK',
            pricePerNight: 30800,
            amenities: ['Giant’s Causeway tour', 'Helicopter ride']
          }
        ]
      }
    }
  },
  usa: {
    transports: {
      bus: {
        rooms: [
          {
            name: 'Manhattan Skyline Hotel',
            location: 'New York, USA',
            pricePerNight: 20800,
            amenities: ['Broadway tickets', 'CityPASS']
          },
          {
            name: 'Chicago River Suites',
            location: 'Chicago, USA',
            pricePerNight: 19600,
            amenities: ['Architectural cruise', 'Jazz club entry']
          },
          {
            name: 'San Francisco Bay Inn',
            location: 'San Francisco, USA',
            pricePerNight: 21400,
            amenities: ['Golden Gate tour', 'Cable car passes']
          }
        ]
      },
      train: {
        rooms: [
          {
            name: 'Boston Historic Brownstone',
            location: 'Boston, USA',
            pricePerNight: 23600,
            amenities: ['Freedom trail guide', 'Breakfast basket']
          },
          {
            name: 'Washington Capitol Residence',
            location: 'Washington DC, USA',
            pricePerNight: 22800,
            amenities: ['Monument night tour', 'Executive lounge']
          },
          {
            name: 'Seattle Waterfront Loft',
            location: 'Seattle, USA',
            pricePerNight: 24200,
            amenities: ['Harbour cruise', 'Coffee tasting']
          }
        ]
      },
      aeroplane: {
        rooms: [
          {
            name: 'Manhattan Park Penthouse',
            location: 'New York, USA',
            pricePerNight: 36800,
            amenities: ['Private driver', 'Helicopter tour']
          },
          {
            name: 'Miami Beachfront Villa',
            location: 'Miami, USA',
            pricePerNight: 35200,
            amenities: ['Yacht charter', 'Beach cabanas']
          },
          {
            name: 'LA Hills Luxury Estate',
            location: 'Los Angeles, USA',
            pricePerNight: 37800,
            amenities: ['Private chef', 'Studio tour']
          }
        ]
      }
    }
  }
};

const INR_FORMATTER = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
});

function App() {
  const [area, setArea] = useState('chennai');
  const [transportMode, setTransportMode] = useState('bus');
  const [nights, setNights] = useState(2);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentForm, setPaymentForm] = useState({
    travelerName: '',
    email: '',
    phone: ''
  });
  const [paymentStatus, setPaymentStatus] = useState('idle');
  const [confirmationCode, setConfirmationCode] = useState('');
  const [confirmationDetails, setConfirmationDetails] = useState(null);

  const areaConfig = AREA_CONFIG[area];
  const baseTripData = TRIP_DATA[areaConfig.group];
  const areaOverrides = AREA_OVERRIDES[area]?.transports ?? {};
  const transports = useMemo(() => {
    return Object.fromEntries(
      Object.entries(baseTripData.transports).map(([mode, value]) => {
        const override = areaOverrides[mode];

        if (!override) {
          return [mode, value];
        }

        return [
          mode,
          {
            ...value,
            ...override,
            rooms: override.rooms ?? value.rooms,
            highlights: override.highlights ?? value.highlights
          }
        ];
      })
    );
  }, [baseTripData, areaOverrides]);
  const description = areaConfig.description ?? baseTripData.description;
  const tripLabel = areaConfig.label;
  const transport = transports[transportMode];

  const totalEstimates = useMemo(() => {
    return transport.rooms.map((room) => ({
      name: room.name,
      total: transport.baseFare + room.pricePerNight * nights
    }));
  }, [transport, nights]);

  const handleRoomSelection = (room, totalEstimate) => {
    setSelectedRoom({
      ...room,
      totalEstimate
    });
    setShowPayment(true);
    setPaymentStatus('idle');
    setPaymentForm({
      travelerName: '',
      email: '',
      phone: ''
    });
    setConfirmationCode('');
    setConfirmationDetails(null);
  };

  const handlePaymentSubmit = (event) => {
    event.preventDefault();
    const randomSegment = Math.random().toString(36).toUpperCase().slice(2, 5);
    const timeSegment = Date.now().toString().slice(-3);
    const code = `TB-${randomSegment}${timeSegment}`;

    const checkIn = new Date();
    const checkOut = new Date(checkIn.getTime());
    checkOut.setDate(checkOut.getDate() + nights);

    const formatDate = (date) =>
      date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });

    setConfirmationCode(code);
    setConfirmationDetails({
      checkIn: formatDate(checkIn),
      checkOut: formatDate(checkOut),
      timestamp: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    });
    setPaymentStatus('success');
  };

  const handleClosePayment = () => {
    setShowPayment(false);
    setSelectedRoom(null);
    setPaymentStatus('idle');
    setConfirmationCode('');
    setConfirmationDetails(null);
  };

  const handleDownloadItinerary = useCallback(() => {
    if (!selectedRoom) {
      return;
    }

    const itineraryLines = [
      'Travel Booking Confirmation',
      '-----------------------------------------',
      `Reference: ${confirmationCode || 'Pending assignment'}`,
      `Traveler: ${paymentForm.travelerName || 'Not specified'}`,
      `Email: ${paymentForm.email || 'Not specified'}`,
      `Contact: ${paymentForm.phone || 'Not specified'}`,
      '',
      `Destination: ${tripLabel} (${areaConfig.group === 'domestic' ? 'Domestic' : 'International'})`,
      `Stay: ${selectedRoom.name}`,
      `Location: ${selectedRoom.location}`,
      `Transport: ${transports[transportMode].label}`,
      `Nights: ${nights}`,
      '',
      `Check-in: ${confirmationDetails?.checkIn || 'TBA'}`,
      `Check-out: ${confirmationDetails?.checkOut || 'TBA'}`,
      `Booked on: ${confirmationDetails?.timestamp || 'In progress'}`,
      '',
      `Package Total: ${INR_FORMATTER.format(selectedRoom.totalEstimate)}`,
      '',
      'Amenities Included:',
      ...selectedRoom.amenities.map((amenity) => ` - ${amenity}`),
      '',
      'Safe travels and enjoy your getaway!'
    ];

    const blob = new Blob([itineraryLines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${confirmationCode || 'travel-itinerary'}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }, [
    selectedRoom,
    confirmationCode,
    paymentForm,
    tripLabel,
    areaConfig.group,
    transports,
    transportMode,
    nights,
    confirmationDetails
  ]);

  return (
    <div className="app-shell">
      <header className="hero">
        <h1>Travel Booking Planner</h1>
        <p>Mix and match transport with curated stays. All prices in INR for easy comparisons.</p>
      </header>

      <main className="content">
        <section className="trip-controls">
          <div className="control-card">
            <span className="control-label">Trip region</span>
            <div className="pill-group">
              {AREA_ORDER.map((areaKey) => {
                const config = AREA_CONFIG[areaKey];

                return (
                <button
                  key={areaKey}
                  className={`pill ${area === areaKey ? 'active' : ''}`}
                  onClick={() => {
                    setArea(areaKey);
                    setTransportMode('bus');
                  }}
                >
                  {config.label}
                </button>
              );
              })}
            </div>
            <p className="control-description">{description}</p>
          </div>

          <div className="control-card">
            <span className="control-label">Mode of transport</span>
            <div className="pill-group">
              {Object.entries(transports).map(([key, value]) => (
                <button
                  key={key}
                  className={`pill ${transportMode === key ? 'active' : ''}`}
                  onClick={() => setTransportMode(key)}
                >
                  {value.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-card">
            <label className="control-label" htmlFor="nights">Stay duration</label>
            <select
              id="nights"
              className="dropdown"
              value={nights}
              onChange={(event) => setNights(Number(event.target.value))}
            >
              {[1, 2, 3, 4, 5, 7].map((value) => (
                <option key={value} value={value}>
                  {value} {value === 1 ? 'night' : 'nights'}
                </option>
              ))}
            </select>
            <p className="control-description">Total package estimate updates instantly.</p>
          </div>
        </section>

        <section className="summary">
          <div className="summary-card">
            <h2>{transport.label}</h2>
            <div className="summary-meta">
              <span>{tripLabel} itinerary</span>
              <span>Travel time: {transport.duration}</span>
            </div>
            <div className="fare-info">
              <span className="fare-value">{INR_FORMATTER.format(transport.baseFare)}</span>
              <span className="fare-label">Base fare per traveller</span>
            </div>
            <ul className="highlight-list">
              {transport.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rooms">
          <div className="section-heading">
            <h3>Rooms paired with your transport</h3>
            <span>Showing {transport.rooms.length} stay options · Packages in INR</span>
          </div>

          <div className="rooms-grid">
            {transport.rooms.map((room, index) => (
              <article
                key={room.name}
                className="room-card"
                role="button"
                tabIndex={0}
                onClick={() => handleRoomSelection(room, totalEstimates[index].total)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleRoomSelection(room, totalEstimates[index].total);
                  }
                }}
              >
                <header>
                  <h4>{room.name}</h4>
                  <span className="room-location">{room.location}</span>
                </header>
                <dl className="room-pricing">
                  <div>
                    <dt>Room per night</dt>
                    <dd>{INR_FORMATTER.format(room.pricePerNight)}</dd>
                  </div>
                  <div>
                    <dt>Package estimate</dt>
                    <dd>{INR_FORMATTER.format(totalEstimates[index].total)}</dd>
                  </div>
                </dl>
                <ul className="amenities">
                  {room.amenities.map((amenity) => (
                    <li key={amenity}>{amenity}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      {showPayment && selectedRoom && (
        <div className="payment-overlay" role="dialog" aria-modal="true" aria-label="Payment gateway">
          <div className="payment-card">
            <header className="payment-header">
              <div>
                <h3>Secure Payment</h3>
                <span>Confirm your booking for {selectedRoom.name}</span>
              </div>
              <button type="button" className="close-button" onClick={handleClosePayment} aria-label="Close payment dialog">
                ×
              </button>
            </header>

            <section className="payment-summary">
              <div>
                <span className="summary-label">Location</span>
                <span>{selectedRoom.location}</span>
              </div>
              <div>
                <span className="summary-label">Package total</span>
                <span>{INR_FORMATTER.format(selectedRoom.totalEstimate)}</span>
              </div>
              <div>
                <span className="summary-label">Included amenities</span>
                <span>{selectedRoom.amenities.join(', ')}</span>
              </div>
            </section>
            {paymentStatus === 'success' ? (
              <div className="payment-success-card" role="status">
                <div className="success-icon" aria-hidden="true">
                  <span className="success-check">✓</span>
                  <span className="success-burst" />
                </div>
                <h4>Payment confirmed</h4>
                <p className="success-subtitle">
                  Your getaway at <strong>{selectedRoom.name}</strong> is officially booked.
                </p>
                <div className="success-reference">
                  Booking reference <span>{confirmationCode}</span>
                </div>
                <div className="success-details">
                  <div>
                    <span className="summary-label">Check-in</span>
                    <span>{confirmationDetails?.checkIn}</span>
                  </div>
                  <div>
                    <span className="summary-label">Check-out</span>
                    <span>{confirmationDetails?.checkOut}</span>
                  </div>
                  <div>
                    <span className="summary-label">Booked on</span>
                    <span>{confirmationDetails?.timestamp}</span>
                  </div>
                </div>
                <div className="success-actions">
                  <button type="button" className="secondary" onClick={handleDownloadItinerary}>
                    Download itinerary
                  </button>
                  <button type="button" className="primary" onClick={handleClosePayment}>
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form className="payment-form" onSubmit={handlePaymentSubmit}>
                <label>
                  Traveler name
                  <input
                    type="text"
                    required
                    value={paymentForm.travelerName}
                    onChange={(event) =>
                      setPaymentForm((current) => ({ ...current, travelerName: event.target.value }))
                    }
                  />
                </label>
                <label>
                  Email address
                  <input
                    type="email"
                    required
                    value={paymentForm.email}
                    onChange={(event) =>
                      setPaymentForm((current) => ({ ...current, email: event.target.value }))
                    }
                  />
                </label>
                <label>
                  Contact number
                  <input
                    type="tel"
                    required
                    value={paymentForm.phone}
                    onChange={(event) =>
                      setPaymentForm((current) => ({ ...current, phone: event.target.value }))
                    }
                  />
                </label>

                <div className="payment-actions">
                  <button type="button" className="secondary" onClick={handleClosePayment}>
                    Cancel
                  </button>
                  <button type="submit" className="primary">
                    Pay now
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <footer className="footer">
        <p>
          Looking for something bespoke? Chat with our travel planners for city-wise activities,
          visa guidance, and more.
        </p>
      </footer>
    </div>
  );
}

export default App;
