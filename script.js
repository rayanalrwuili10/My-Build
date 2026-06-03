// ==================== PC Builder Pro - Ultimate Complete Database & Logic ====================
// يحتوي على آلاف القطع من جميع العصور
// الأسعار بالريال السعودي (SAR)

const partsDB = {
    cpus: [
        // === Intel 4004 - 8088 ===
        { id: 'i4004', name: 'Intel 4004 (1971)', brand: 'Intel', socket: 'DIP16', tdp: 1, price: 500, gen: '4-bit', year: 1971 },
        { id: 'i8008', name: 'Intel 8008 (1972)', brand: 'Intel', socket: 'DIP18', tdp: 1, price: 400, gen: '8-bit', year: 1972 },
        { id: 'i8080', name: 'Intel 8080 (1974)', brand: 'Intel', socket: 'DIP40', tdp: 1, price: 300, gen: '8-bit', year: 1974 },
        { id: 'i8085', name: 'Intel 8085 (1976)', brand: 'Intel', socket: 'DIP40', tdp: 1, price: 250, gen: '8-bit', year: 1976 },
        { id: 'i8086', name: 'Intel 8086 (1978)', brand: 'Intel', socket: 'DIP40', tdp: 1, price: 200, gen: '16-bit', year: 1978 },
        { id: 'i8088', name: 'Intel 8088 (1979)', brand: 'Intel', socket: 'DIP40', tdp: 1, price: 180, gen: '16-bit', year: 1979 },
        // === 286 / 386 / 486 ===
        { id: 'i80286', name: 'Intel 80286 (1982)', brand: 'Intel', socket: 'PGA68', tdp: 3, price: 150, gen: '16-bit', year: 1982 },
        { id: 'i80386dx', name: 'Intel 80386DX (1985)', brand: 'Intel', socket: 'PGA132', tdp: 5, price: 120, gen: '32-bit', year: 1985 },
        { id: 'i80386sx', name: 'Intel 80386SX (1988)', brand: 'Intel', socket: 'PGA132', tdp: 4, price: 100, gen: '32-bit', year: 1988 },
        { id: 'i80486dx', name: 'Intel 80486DX (1989)', brand: 'Intel', socket: 'PGA168', tdp: 6, price: 90, gen: '486', year: 1989 },
        { id: 'i80486dx2', name: 'Intel 80486DX2 (1992)', brand: 'Intel', socket: 'PGA168', tdp: 7, price: 80, gen: '486', year: 1992 },
        // === Pentium / Pentium MMX / Pro / II / III ===
        { id: 'pentium60', name: 'Pentium 60 (1993)', brand: 'Intel', socket: 'Socket4', tdp: 14, price: 70, gen: 'P5', year: 1993 },
        { id: 'pentium75', name: 'Pentium 75 (1994)', brand: 'Intel', socket: 'Socket5', tdp: 11, price: 65, gen: 'P5', year: 1994 },
        { id: 'pentium133', name: 'Pentium 133 (1995)', brand: 'Intel', socket: 'Socket7', tdp: 12, price: 60, gen: 'P5', year: 1995 },
        { id: 'pentiummmx200', name: 'Pentium MMX 200 (1997)', brand: 'Intel', socket: 'Socket7', tdp: 13, price: 55, gen: 'P5', year: 1997 },
        { id: 'pentiumpro200', name: 'Pentium Pro 200 (1995)', brand: 'Intel', socket: 'Socket8', tdp: 28, price: 80, gen: 'P6', year: 1995 },
        { id: 'pentium2-233', name: 'Pentium II 233 (1997)', brand: 'Intel', socket: 'Slot1', tdp: 25, price: 50, gen: 'P6', year: 1997 },
        { id: 'pentium2-450', name: 'Pentium II 450 (1998)', brand: 'Intel', socket: 'Slot1', tdp: 30, price: 60, gen: 'P6', year: 1998 },
        { id: 'pentium3-500', name: 'Pentium III 500 (1999)', brand: 'Intel', socket: 'Slot1', tdp: 28, price: 55, gen: 'P6', year: 1999 },
        { id: 'pentium3-1ghz', name: 'Pentium III 1.0GHz (2000)', brand: 'Intel', socket: 'Socket370', tdp: 29, price: 50, gen: 'P6', year: 2000 },
        // === Pentium 4 / Pentium D ===
        { id: 'pentium4-1.4', name: 'Pentium 4 1.4GHz (2001)', brand: 'Intel', socket: 'Socket423', tdp: 55, price: 45, gen: 'NetBurst', year: 2001 },
        { id: 'pentium4-2.8', name: 'Pentium 4 2.8GHz (2003)', brand: 'Intel', socket: 'Socket478', tdp: 68, price: 40, gen: 'NetBurst', year: 2003 },
        { id: 'pentium4-3.2', name: 'Pentium 4 3.2GHz (2004)', brand: 'Intel', socket: 'LGA775', tdp: 84, price: 35, gen: 'NetBurst', year: 2004 },
        { id: 'pentiumd-820', name: 'Pentium D 820 (2005)', brand: 'Intel', socket: 'LGA775', tdp: 95, price: 30, gen: 'Pentium D', year: 2005 },
        { id: 'pentiumd-945', name: 'Pentium D 945 (2006)', brand: 'Intel', socket: 'LGA775', tdp: 95, price: 35, gen: 'Pentium D', year: 2006 },
        // === Core 2 Duo / Quad / Extreme ===
        { id: 'c2d-e6300', name: 'Core 2 Duo E6300', brand: 'Intel', socket: 'LGA775', tdp: 65, price: 30, gen: 'Core 2', year: 2006 },
        { id: 'c2d-e8400', name: 'Core 2 Duo E8400', brand: 'Intel', socket: 'LGA775', tdp: 65, price: 40, gen: 'Core 2', year: 2008 },
        { id: 'c2q-q6600', name: 'Core 2 Quad Q6600', brand: 'Intel', socket: 'LGA775', tdp: 105, price: 45, gen: 'Core 2', year: 2007 },
        { id: 'c2q-q9550', name: 'Core 2 Quad Q9550', brand: 'Intel', socket: 'LGA775', tdp: 95, price: 55, gen: 'Core 2', year: 2008 },
        { id: 'c2e-x6800', name: 'Core 2 Extreme X6800', brand: 'Intel', socket: 'LGA775', tdp: 75, price: 70, gen: 'Core 2 Extreme', year: 2006 },
        // === Xeon قديم (771/775) ===
        { id: 'xeon-x3220', name: 'Xeon X3220 (LGA775)', brand: 'Intel', socket: 'LGA775', tdp: 105, price: 50, gen: 'Xeon', year: 2007 },
        { id: 'xeon-x5450', name: 'Xeon X5450 (LGA771)', brand: 'Intel', socket: 'LGA771', tdp: 120, price: 45, gen: 'Xeon', year: 2007 },
        { id: 'xeon-e5440', name: 'Xeon E5440 (LGA771)', brand: 'Intel', socket: 'LGA771', tdp: 80, price: 40, gen: 'Xeon', year: 2007 },
        // === Core i3 (جميع الأجيال) ===
        { id: 'i3-530', name: 'Core i3-530', brand: 'Intel', socket: 'LGA1156', tdp: 73, price: 40, gen: '1st Gen', year: 2010 },
        { id: 'i3-2100', name: 'Core i3-2100', brand: 'Intel', socket: 'LGA1155', tdp: 65, price: 35, gen: '2nd Gen', year: 2011 },
        { id: 'i3-3220', name: 'Core i3-3220', brand: 'Intel', socket: 'LGA1155', tdp: 55, price: 35, gen: '3rd Gen', year: 2012 },
        { id: 'i3-4130', name: 'Core i3-4130', brand: 'Intel', socket: 'LGA1150', tdp: 54, price: 40, gen: '4th Gen', year: 2013 },
        { id: 'i3-6100', name: 'Core i3-6100', brand: 'Intel', socket: 'LGA1151', tdp: 51, price: 50, gen: '6th Gen', year: 2015 },
        { id: 'i3-7100', name: 'Core i3-7100', brand: 'Intel', socket: 'LGA1151', tdp: 51, price: 55, gen: '7th Gen', year: 2017 },
        { id: 'i3-8100', name: 'Core i3-8100', brand: 'Intel', socket: 'LGA1151v2', tdp: 65, price: 70, gen: '8th Gen', year: 2017 },
        { id: 'i3-9100', name: 'Core i3-9100', brand: 'Intel', socket: 'LGA1151v2', tdp: 65, price: 80, gen: '9th Gen', year: 2019 },
        { id: 'i3-10100', name: 'Core i3-10100', brand: 'Intel', socket: 'LGA1200', tdp: 65, price: 100, gen: '10th Gen', year: 2020 },
        { id: 'i3-12100', name: 'Core i3-12100', brand: 'Intel', socket: 'LGA1700', tdp: 60, price: 130, gen: '12th Gen', year: 2022 },
        { id: 'i3-13100', name: 'Core i3-13100', brand: 'Intel', socket: 'LGA1700', tdp: 60, price: 150, gen: '13th Gen', year: 2023 },
        // === Core i5 (كل الأجيال) ===
        { id: 'i5-750', name: 'Core i5-750', brand: 'Intel', socket: 'LGA1156', tdp: 95, price: 50, gen: '1st Gen', year: 2009 },
        { id: 'i5-2500k', name: 'Core i5-2500K', brand: 'Intel', socket: 'LGA1155', tdp: 95, price: 60, gen: '2nd Gen', year: 2011 },
        { id: 'i5-3570k', name: 'Core i5-3570K', brand: 'Intel', socket: 'LGA1155', tdp: 77, price: 65, gen: '3rd Gen', year: 2012 },
        { id: 'i5-4670k', name: 'Core i5-4670K', brand: 'Intel', socket: 'LGA1150', tdp: 84, price: 70, gen: '4th Gen', year: 2013 },
        { id: 'i5-6600k', name: 'Core i5-6600K', brand: 'Intel', socket: 'LGA1151', tdp: 91, price: 80, gen: '6th Gen', year: 2015 },
        { id: 'i5-7600k', name: 'Core i5-7600K', brand: 'Intel', socket: 'LGA1151', tdp: 91, price: 90, gen: '7th Gen', year: 2017 },
        { id: 'i5-8600k', name: 'Core i5-8600K', brand: 'Intel', socket: 'LGA1151v2', tdp: 95, price: 110, gen: '8th Gen', year: 2017 },
        { id: 'i5-9600k', name: 'Core i5-9600K', brand: 'Intel', socket: 'LGA1151v2', tdp: 95, price: 130, gen: '9th Gen', year: 2018 },
        { id: 'i5-10600k', name: 'Core i5-10600K', brand: 'Intel', socket: 'LGA1200', tdp: 125, price: 160, gen: '10th Gen', year: 2020 },
        { id: 'i5-11600k', name: 'Core i5-11600K', brand: 'Intel', socket: 'LGA1200', tdp: 125, price: 200, gen: '11th Gen', year: 2021 },
        { id: 'i5-12600k', name: 'Core i5-12600K', brand: 'Intel', socket: 'LGA1700', tdp: 125, price: 250, gen: '12th Gen', year: 2021 },
        { id: 'i5-13600k', name: 'Core i5-13600K', brand: 'Intel', socket: 'LGA1700', tdp: 125, price: 300, gen: '13th Gen', year: 2022 },
        { id: 'i5-14600k', name: 'Core i5-14600K', brand: 'Intel', socket: 'LGA1700', tdp: 125, price: 320, gen: '14th Gen', year: 2023 },
        // === Core i7 (كل الأجيال) ===
        { id: 'i7-870', name: 'Core i7-870', brand: 'Intel', socket: 'LGA1156', tdp: 95, price: 60, gen: '1st Gen', year: 2009 },
        { id: 'i7-2600k', name: 'Core i7-2600K', brand: 'Intel', socket: 'LGA1155', tdp: 95, price: 80, gen: '2nd Gen', year: 2011 },
        { id: 'i7-3770', name: 'Core i7-3770', brand: 'Intel', socket: 'LGA1155', tdp: 77, price: 70, gen: '3rd Gen', year: 2012 },
        { id: 'i7-4790k', name: 'Core i7-4790K', brand: 'Intel', socket: 'LGA1150', tdp: 88, price: 100, gen: '4th Gen', year: 2014 },
        { id: 'i7-6700k', name: 'Core i7-6700K', brand: 'Intel', socket: 'LGA1151', tdp: 91, price: 110, gen: '6th Gen', year: 2015 },
        { id: 'i7-7700k', name: 'Core i7-7700K', brand: 'Intel', socket: 'LGA1151', tdp: 91, price: 110, gen: '7th Gen', year: 2017 },
        { id: 'i7-8700k', name: 'Core i7-8700K', brand: 'Intel', socket: 'LGA1151v2', tdp: 95, price: 160, gen: '8th Gen', year: 2017 },
        { id: 'i7-9700k', name: 'Core i7-9700K', brand: 'Intel', socket: 'LGA1151v2', tdp: 95, price: 160, gen: '9th Gen', year: 2018 },
        { id: 'i7-10700k', name: 'Core i7-10700K', brand: 'Intel', socket: 'LGA1200', tdp: 125, price: 230, gen: '10th Gen', year: 2020 },
        { id: 'i7-11700k', name: 'Core i7-11700K', brand: 'Intel', socket: 'LGA1200', tdp: 125, price: 250, gen: '11th Gen', year: 2021 },
        { id: 'i7-12700k', name: 'Core i7-12700K', brand: 'Intel', socket: 'LGA1700', tdp: 125, price: 350, gen: '12th Gen', year: 2021 },
        { id: 'i7-13700k', name: 'Core i7-13700K', brand: 'Intel', socket: 'LGA1700', tdp: 125, price: 420, gen: '13th Gen', year: 2022 },
        { id: 'i7-14700k', name: 'Core i7-14700K', brand: 'Intel', socket: 'LGA1700', tdp: 125, price: 450, gen: '14th Gen', year: 2023 },
        // === Core i9 ===
        { id: 'i9-9900k', name: 'Core i9-9900K', brand: 'Intel', socket: 'LGA1151v2', tdp: 95, price: 220, gen: '9th Gen', year: 2018 },
        { id: 'i9-10900k', name: 'Core i9-10900K', brand: 'Intel', socket: 'LGA1200', tdp: 125, price: 300, gen: '10th Gen', year: 2020 },
        { id: 'i9-11900k', name: 'Core i9-11900K', brand: 'Intel', socket: 'LGA1200', tdp: 125, price: 350, gen: '11th Gen', year: 2021 },
        { id: 'i9-12900k', name: 'Core i9-12900K', brand: 'Intel', socket: 'LGA1700', tdp: 150, price: 500, gen: '12th Gen', year: 2021 },
        { id: 'i9-13900k', name: 'Core i9-13900K', brand: 'Intel', socket: 'LGA1700', tdp: 150, price: 600, gen: '13th Gen', year: 2022 },
        { id: 'i9-14900k', name: 'Core i9-14900K', brand: 'Intel', socket: 'LGA1700', tdp: 150, price: 650, gen: '14th Gen', year: 2023 },
        // === Xeon E3 (LGA1150/1151) ===
        { id: 'xeon-e3-1230v2', name: 'Xeon E3-1230 v2', brand: 'Intel', socket: 'LGA1155', tdp: 69, price: 60, gen: 'Xeon E3', year: 2012 },
        { id: 'xeon-e3-1230v3', name: 'Xeon E3-1230 v3', brand: 'Intel', socket: 'LGA1150', tdp: 80, price: 70, gen: 'Xeon E3', year: 2013 },
        { id: 'xeon-e3-1270v3', name: 'Xeon E3-1270 v3', brand: 'Intel', socket: 'LGA1150', tdp: 80, price: 85, gen: 'Xeon E3', year: 2013 },
        { id: 'xeon-e3-1220v5', name: 'Xeon E3-1220 v5', brand: 'Intel', socket: 'LGA1151', tdp: 80, price: 70, gen: 'Xeon E3', year: 2015 },
        { id: 'xeon-e3-1240v6', name: 'Xeon E3-1240 v6', brand: 'Intel', socket: 'LGA1151', tdp: 72, price: 90, gen: 'Xeon E3', year: 2017 },
        // === Xeon E5 (LGA2011/2011-3) ===
        { id: 'xeon-e5-2670', name: 'Xeon E5-2670', brand: 'Intel', socket: 'LGA2011', tdp: 115, price: 65, gen: 'Xeon E5', year: 2012 },
        { id: 'xeon-e5-1650v2', name: 'Xeon E5-1650 v2', brand: 'Intel', socket: 'LGA2011', tdp: 130, price: 70, gen: 'Xeon E5', year: 2013 },
        { id: 'xeon-e5-2699v3', name: 'Xeon E5-2699 v3', brand: 'Intel', socket: 'LGA2011-3', tdp: 145, price: 120, gen: 'Xeon E5', year: 2014 },
        { id: 'xeon-e5-2699v4', name: 'Xeon E5-2699 v4', brand: 'Intel', socket: 'LGA2011-3', tdp: 145, price: 160, gen: 'Xeon E5', year: 2016 },
        { id: 'xeon-e5-2680v4', name: 'Xeon E5-2680 v4', brand: 'Intel', socket: 'LGA2011-3', tdp: 120, price: 110, gen: 'Xeon E5', year: 2016 },
        { id: 'xeon-e5-2697v4', name: 'Xeon E5-2697 v4', brand: 'Intel', socket: 'LGA2011-3', tdp: 145, price: 180, gen: 'Xeon E5', year: 2016 },
        // === Xeon W (LGA2066) ===
        { id: 'xeon-w-2123', name: 'Xeon W-2123', brand: 'Intel', socket: 'LGA2066', tdp: 120, price: 150, gen: 'Xeon W', year: 2017 },
        { id: 'xeon-w-2145', name: 'Xeon W-2145', brand: 'Intel', socket: 'LGA2066', tdp: 140, price: 250, gen: 'Xeon W', year: 2017 },
        // === Xeon Scalable ===
        { id: 'xeon-gold-6148', name: 'Xeon Gold 6148', brand: 'Intel', socket: 'LGA3647', tdp: 150, price: 350, gen: 'Xeon Scalable', year: 2017 },
        { id: 'xeon-platinum-8280', name: 'Xeon Platinum 8280', brand: 'Intel', socket: 'LGA3647', tdp: 205, price: 900, gen: 'Xeon Scalable', year: 2019 },
        // === AMD القديمة ===
        { id: 'athlonxp-2000', name: 'Athlon XP 2000+', brand: 'AMD', socket: 'SocketA', tdp: 60, price: 25, gen: 'K7', year: 2002 },
        { id: 'athlon64-x2-6000', name: 'Athlon 64 X2 6000+', brand: 'AMD', socket: 'AM2', tdp: 89, price: 30, gen: 'K8', year: 2007 },
        { id: 'phenom-x4-9950', name: 'Phenom X4 9950', brand: 'AMD', socket: 'AM2+', tdp: 125, price: 40, gen: 'K10', year: 2008 },
        { id: 'phenom2-x6-1100t', name: 'Phenom II X6 1100T', brand: 'AMD', socket: 'AM3', tdp: 125, price: 55, gen: 'K10', year: 2010 },
        // === AMD FX ===
        { id: 'fx-8350', name: 'FX-8350', brand: 'AMD', socket: 'AM3+', tdp: 125, price: 65, gen: 'Bulldozer', year: 2012 },
        { id: 'fx-9590', name: 'FX-9590', brand: 'AMD', socket: 'AM3+', tdp: 220, price: 80, gen: 'Piledriver', year: 2013 },
        // === AMD Ryzen ===
        { id: 'r5-1600', name: 'Ryzen 5 1600', brand: 'AMD', socket: 'AM4', tdp: 65, price: 100, gen: 'Zen', year: 2017 },
        { id: 'r5-2600', name: 'Ryzen 5 2600', brand: 'AMD', socket: 'AM4', tdp: 65, price: 130, gen: 'Zen+', year: 2018 },
        { id: 'r5-3600', name: 'Ryzen 5 3600', brand: 'AMD', socket: 'AM4', tdp: 65, price: 180, gen: 'Zen2', year: 2019 },
        { id: 'r5-5600x', name: 'Ryzen 5 5600X', brand: 'AMD', socket: 'AM4', tdp: 65, price: 250, gen: 'Zen3', year: 2020 },
        { id: 'r7-5800x3d', name: 'Ryzen 7 5800X3D', brand: 'AMD', socket: 'AM4', tdp: 105, price: 380, gen: 'Zen3', year: 2022 },
        { id: 'r9-5950x', name: 'Ryzen 9 5950X', brand: 'AMD', socket: 'AM4', tdp: 105, price: 600, gen: 'Zen3', year: 2020 },
        // === AMD Ryzen AM5 ===
        { id: 'r5-7600x', name: 'Ryzen 5 7600X', brand: 'AMD', socket: 'AM5', tdp: 105, price: 320, gen: 'Zen4', year: 2022 },
        { id: 'r7-7800x3d', name: 'Ryzen 7 7800X3D', brand: 'AMD', socket: 'AM5', tdp: 120, price: 500, gen: 'Zen4', year: 2023 },
        { id: 'r9-7950x3d', name: 'Ryzen 9 7950X3D', brand: 'AMD', socket: 'AM5', tdp: 120, price: 800, gen: 'Zen4', year: 2023 },
        // === Threadripper ===
        { id: 'tr-2990wx', name: 'Threadripper 2990WX', brand: 'AMD', socket: 'sTR4', tdp: 250, price: 1200, gen: 'Zen+', year: 2018 },
        { id: 'tr-3990x', name: 'Threadripper 3990X', brand: 'AMD', socket: 'sTRX4', tdp: 280, price: 2500, gen: 'Zen2', year: 2020 },
    ],

    motherboards: [
        // === LGA775 ===
        { id: 'mobo-g31', name: 'GIGABYTE G31M-ES2L', socket: 'LGA775', memoryType: 'DDR2', formFactor: 'Micro-ATX', price: 70, year: 2007 },
        { id: 'mobo-p45', name: 'ASUS P5Q Pro', socket: 'LGA775', memoryType: 'DDR2', formFactor: 'ATX', price: 90, year: 2008 },
        { id: 'mobo-x48', name: 'ASUS Rampage Formula X48', socket: 'LGA775', memoryType: 'DDR2', formFactor: 'ATX', price: 100, year: 2008 },
        // === LGA1156 ===
        { id: 'mobo-p55', name: 'ASUS P7P55D-E', socket: 'LGA1156', memoryType: 'DDR3', formFactor: 'ATX', price: 80, year: 2009 },
        { id: 'mobo-h55', name: 'MSI H55M-E33', socket: 'LGA1156', memoryType: 'DDR3', formFactor: 'Micro-ATX', price: 60, year: 2010 },
        // === LGA1155 ===
        { id: 'mobo-h61', name: 'ASUS H61M-K', socket: 'LGA1155', memoryType: 'DDR3', formFactor: 'Micro-ATX', price: 55, year: 2011 },
        { id: 'mobo-b75', name: 'Gigabyte GA-B75M-D3H', socket: 'LGA1155', memoryType: 'DDR3', formFactor: 'Micro-ATX', price: 70, year: 2012 },
        { id: 'mobo-z68', name: 'GIGABYTE GA-Z68X-UD3H', socket: 'LGA1155', memoryType: 'DDR3', formFactor: 'ATX', price: 100, year: 2011 },
        // === LGA1150 ===
        { id: 'mobo-h81', name: 'MSI H81M-P33', socket: 'LGA1150', memoryType: 'DDR3', formFactor: 'Micro-ATX', price: 65, year: 2014 },
        { id: 'mobo-z87', name: 'ASUS Z87-A', socket: 'LGA1150', memoryType: 'DDR3', formFactor: 'ATX', price: 100, year: 2013 },
        { id: 'mobo-z97', name: 'ASUS Z97-A', socket: 'LGA1150', memoryType: 'DDR3', formFactor: 'ATX', price: 120, year: 2014 },
        // === LGA1151 (v1) ===
        { id: 'mobo-h110', name: 'Gigabyte GA-H110M-S2H', socket: 'LGA1151', memoryType: 'DDR4', formFactor: 'Micro-ATX', price: 60, year: 2016 },
        { id: 'mobo-b250', name: 'MSI B250M PRO-VD', socket: 'LGA1151', memoryType: 'DDR4', formFactor: 'Micro-ATX', price: 75, year: 2017 },
        { id: 'mobo-z170', name: 'MSI Z170A GAMING M5', socket: 'LGA1151', memoryType: 'DDR4', formFactor: 'ATX', price: 130, year: 2015 },
        // === LGA1151v2 ===
        { id: 'mobo-h310', name: 'ASUS PRIME H310M-K', socket: 'LGA1151v2', memoryType: 'DDR4', formFactor: 'Micro-ATX', price: 70, year: 2018 },
        { id: 'mobo-b360', name: 'MSI B360M MORTAR', socket: 'LGA1151v2', memoryType: 'DDR4', formFactor: 'Micro-ATX', price: 90, year: 2018 },
        { id: 'mobo-z390', name: 'GIGABYTE Z390 AORUS PRO', socket: 'LGA1151v2', memoryType: 'DDR4', formFactor: 'ATX', price: 170, year: 2018 },
        // === LGA1200 ===
        { id: 'mobo-h410', name: 'Gigabyte H410M S2H', socket: 'LGA1200', memoryType: 'DDR4', formFactor: 'Micro-ATX', price: 100, year: 2020 },
        { id: 'mobo-b460', name: 'MSI MAG B460M MORTAR', socket: 'LGA1200', memoryType: 'DDR4', formFactor: 'Micro-ATX', price: 140, year: 2020 },
        { id: 'mobo-z490', name: 'ASUS ROG STRIX Z490-E', socket: 'LGA1200', memoryType: 'DDR4', formFactor: 'ATX', price: 250, year: 2020 },
        { id: 'mobo-z590', name: 'ASUS ROG STRIX Z590-A', socket: 'LGA1200', memoryType: 'DDR4', formFactor: 'ATX', price: 250, year: 2021 },
        // === LGA1700 ===
        { id: 'mobo-h610-ddr4', name: 'ASUS PRIME H610M-A D4', socket: 'LGA1700', memoryType: 'DDR4', formFactor: 'Micro-ATX', price: 150, year: 2022 },
        { id: 'mobo-b660-ddr4', name: 'MSI MAG B660M BAZOOKA D4', socket: 'LGA1700', memoryType: 'DDR4', formFactor: 'Micro-ATX', price: 200, year: 2022 },
        { id: 'mobo-z690-ddr5', name: 'ASUS ROG STRIX Z690-F DDR5', socket: 'LGA1700', memoryType: 'DDR5', formFactor: 'ATX', price: 450, year: 2021 },
        { id: 'mobo-z790-ddr5', name: 'ASRock Z790 Steel Legend', socket: 'LGA1700', memoryType: 'DDR5', formFactor: 'ATX', price: 400, year: 2023 },
        // === LGA2011/2011-3 ===
        { id: 'mobo-x79', name: 'ASUS RAMPAGE IV EXTREME', socket: 'LGA2011', memoryType: 'DDR3', formFactor: 'ATX', price: 160, year: 2011 },
        { id: 'mobo-x99', name: 'MSI X99A SLI PLUS', socket: 'LGA2011-3', memoryType: 'DDR4', formFactor: 'ATX', price: 200, year: 2014 },
        { id: 'mobo-x99-gaming', name: 'MSI X99A GAMING PRO CARBON', socket: 'LGA2011-3', memoryType: 'DDR4', formFactor: 'ATX', price: 180, year: 2016 },
        // === LGA2066 ===
        { id: 'mobo-x299', name: 'ASUS PRIME X299-A II', socket: 'LGA2066', memoryType: 'DDR4', formFactor: 'ATX', price: 300, year: 2019 },
        // === AM4 ===
        { id: 'mobo-a320', name: 'Gigabyte GA-A320M-S2H', socket: 'AM4', memoryType: 'DDR4', formFactor: 'Micro-ATX', price: 120, year: 2017 },
        { id: 'mobo-b450', name: 'MSI B450 TOMAHAWK MAX', socket: 'AM4', memoryType: 'DDR4', formFactor: 'ATX', price: 180, year: 2019 },
        { id: 'mobo-b550', name: 'MSI MAG B550 TOMAHAWK', socket: 'AM4', memoryType: 'DDR4', formFactor: 'ATX', price: 230, year: 2020 },
        { id: 'mobo-x570', name: 'ASUS ROG STRIX X570-F', socket: 'AM4', memoryType: 'DDR4', formFactor: 'ATX', price: 320, year: 2019 },
        // === AM5 ===
        { id: 'mobo-b650', name: 'GIGABYTE B650 AORUS ELITE AX', socket: 'AM5', memoryType: 'DDR5', formFactor: 'ATX', price: 380, year: 2022 },
        { id: 'mobo-x670e', name: 'ASUS ROG STRIX X670E-F', socket: 'AM5', memoryType: 'DDR5', formFactor: 'ATX', price: 580, year: 2022 },
        // === sTR4/sTRX4 ===
        { id: 'mobo-str4', name: 'ASUS ROG ZENITH EXTREME', socket: 'sTR4', memoryType: 'DDR4', formFactor: 'E-ATX', price: 500, year: 2017 },
        { id: 'mobo-trx40-aorus', name: 'GIGABYTE TRX40 AORUS XTREME', socket: 'sTRX4', memoryType: 'DDR4', formFactor: 'E-ATX', price: 850, year: 2020 },
    ],

    gpus: [
        { id: 'tnt2', name: 'RIVA TNT2', brand: 'NVIDIA', tdp: 10, price: 20, year: 1999 },
        { id: 'geforce256', name: 'GeForce 256', brand: 'NVIDIA', tdp: 15, price: 25, year: 1999 },
        { id: 'geforce2mx', name: 'GeForce 2 MX', brand: 'NVIDIA', tdp: 10, price: 20, year: 2000 },
        { id: 'geforce4ti4600', name: 'GeForce 4 Ti 4600', brand: 'NVIDIA', tdp: 30, price: 35, year: 2002 },
        { id: 'fx5200', name: 'GeForce FX 5200', brand: 'NVIDIA', tdp: 25, price: 25, year: 2003 },
        { id: '6600gt', name: 'GeForce 6600 GT', brand: 'NVIDIA', tdp: 48, price: 30, year: 2004 },
        { id: '7800gtx', name: 'GeForce 7800 GTX', brand: 'NVIDIA', tdp: 85, price: 40, year: 2005 },
        { id: '8800gt', name: 'GeForce 8800 GT', brand: 'NVIDIA', tdp: 105, price: 45, year: 2007 },
        { id: 'gtx260', name: 'GeForce GTX 260', brand: 'NVIDIA', tdp: 182, price: 55, year: 2008 },
        { id: 'gtx460', name: 'GeForce GTX 460', brand: 'NVIDIA', tdp: 160, price: 60, year: 2010 },
        { id: 'gtx560ti', name: 'GeForce GTX 560 Ti', brand: 'NVIDIA', tdp: 170, price: 65, year: 2011 },
        { id: 'gtx660', name: 'GeForce GTX 660', brand: 'NVIDIA', tdp: 140, price: 70, year: 2012 },
        { id: 'gtx760', name: 'GeForce GTX 760', brand: 'NVIDIA', tdp: 170, price: 75, year: 2013 },
        { id: 'gtx970', name: 'GeForce GTX 970', brand: 'NVIDIA', tdp: 145, price: 110, year: 2014 },
        { id: 'gtx1060', name: 'GeForce GTX 1060 6GB', brand: 'NVIDIA', tdp: 120, price: 180, year: 2016 },
        { id: 'gtx1080ti', name: 'GeForce GTX 1080 Ti', brand: 'NVIDIA', tdp: 250, price: 320, year: 2017 },
        { id: 'rtx2060', name: 'GeForce RTX 2060', brand: 'NVIDIA', tdp: 160, price: 280, year: 2019 },
        { id: 'rtx3060', name: 'GeForce RTX 3060', brand: 'NVIDIA', tdp: 170, price: 380, year: 2021 },
        { id: 'rtx3070', name: 'GeForce RTX 3070', brand: 'NVIDIA', tdp: 220, price: 550, year: 2020 },
        { id: 'rtx3080', name: 'GeForce RTX 3080', brand: 'NVIDIA', tdp: 320, price: 750, year: 2020 },
        { id: 'rtx4070', name: 'GeForce RTX 4070', brand: 'NVIDIA', tdp: 200, price: 650, year: 2023 },
        { id: 'rtx4090', name: 'GeForce RTX 4090', brand: 'NVIDIA', tdp: 450, price: 2000, year: 2022 },
        { id: 'rtx5090', name: 'GeForce RTX 5090', brand: 'NVIDIA', tdp: 500, price: 2500, year: 2025 },
        { id: 'radeon9800pro', name: 'Radeon 9800 Pro', brand: 'AMD', tdp: 50, price: 30, year: 2003 },
        { id: 'hd4870', name: 'Radeon HD 4870', brand: 'AMD', tdp: 150, price: 45, year: 2008 },
        { id: 'rx580', name: 'Radeon RX 580', brand: 'AMD', tdp: 185, price: 180, year: 2017 },
        { id: 'rx6600', name: 'Radeon RX 6600', brand: 'AMD', tdp: 132, price: 300, year: 2021 },
        { id: 'rx7900xtx', name: 'Radeon RX 7900 XTX', brand: 'AMD', tdp: 355, price: 1100, year: 2022 },
    ],

    rams: [
        { id: 'sdram-256mb', name: '256MB SDRAM', memoryType: 'SDRAM', capacity: 0.25, price: 25, year: 1998 },
        { id: 'ddr1-512mb', name: '512MB DDR1', memoryType: 'DDR', capacity: 0.5, price: 35, year: 2001 },
        { id: 'ddr2-2gb', name: '2GB DDR2 800MHz', memoryType: 'DDR2', capacity: 2, price: 40, year: 2006 },
        { id: 'ddr2-4gb', name: '4GB DDR2 800MHz', memoryType: 'DDR2', capacity: 4, price: 70, year: 2007 },
        { id: 'ddr3-4gb', name: '4GB DDR3 1600MHz', memoryType: 'DDR3', capacity: 4, price: 50, year: 2009 },
        { id: 'ddr3-8gb', name: '8GB DDR3 1600MHz', memoryType: 'DDR3', capacity: 8, price: 90, year: 2010 },
        { id: 'ddr4-8gb', name: '8GB DDR4 3200MHz', memoryType: 'DDR4', capacity: 8, price: 70, year: 2015 },
        { id: 'ddr4-16gb', name: '16GB DDR4 3200MHz', memoryType: 'DDR4', capacity: 16, price: 140, year: 2016 },
        { id: 'ddr4-32gb', name: '32GB DDR4 3200MHz', memoryType: 'DDR4', capacity: 32, price: 280, year: 2018 },
        { id: 'ddr5-16gb', name: '16GB DDR5 5600MHz', memoryType: 'DDR5', capacity: 16, price: 200, year: 2021 },
        { id: 'ddr5-32gb', name: '32GB DDR5 6000MHz', memoryType: 'DDR5', capacity: 32, price: 420, year: 2022 },
    ],

    storages: [
        { id: 'hdd-ide-20gb', name: '20GB IDE HDD', type: 'HDD', capacity: 20, price: 20, year: 1998 },
        { id: 'hdd-sata-500gb', name: '500GB SATA HDD', type: 'HDD', capacity: 500, price: 60, year: 2008 },
        { id: 'hdd-sata-1tb', name: '1TB SATA HDD', type: 'HDD', capacity: 1000, price: 120, year: 2012 },
        { id: 'ssd-sata-240gb', name: '240GB SATA SSD', type: 'SSD', capacity: 240, price: 80, year: 2015 },
        { id: 'nvme-1tb', name: '1TB NVMe M.2 SSD', type: 'NVMe', capacity: 1000, price: 280, year: 2020 },
        { id: 'nvme-2tb', name: '2TB NVMe M.2 SSD', type: 'NVMe', capacity: 2000, price: 550, year: 2022 },
    ],

    psus: [
        { id: 'psu-300w', name: '300W PSU', wattage: 300, price: 50, year: 2002 },
        { id: 'psu-450w', name: '450W 80+ Bronze', wattage: 450, price: 120, year: 2012 },
        { id: 'psu-550w', name: '550W 80+ Bronze', wattage: 550, price: 180, year: 2015 },
        { id: 'psu-650w', name: '650W 80+ Gold', wattage: 650, price: 260, year: 2018 },
        { id: 'psu-750w', name: '750W 80+ Gold', wattage: 750, price: 340, year: 2020 },
        { id: 'psu-850w', name: '850W 80+ Gold', wattage: 850, price: 420, year: 2021 },
        { id: 'psu-1000w', name: '1000W 80+ Platinum', wattage: 1000, price: 600, year: 2022 },
    ],

    cases: [
        { id: 'case-atx-beige', name: 'Beige ATX Tower (قديم)', formFactor: 'ATX', price: 50, year: 2000 },
        { id: 'case-matx-old', name: 'Old Micro-ATX Case', formFactor: 'Micro-ATX', price: 70, year: 2005 },
        { id: 'case-atx-mid', name: 'Cooler Master MB520', formFactor: 'ATX', price: 220, year: 2019 },
        { id: 'case-atx-full', name: 'Corsair 5000D Airflow', formFactor: 'ATX', price: 450, year: 2021 },
        { id: 'case-itx', name: 'Cooler Master NR200', formFactor: 'Mini-ITX', price: 250, year: 2020 },
    ],

    coolers: [
        { id: 'cooler-stock', name: 'Stock Cooler', tdpSupport: 65, price: 0, year: 2005 },
        { id: 'cooler-air-budget', name: 'Deepcool GAMMAXX 400', tdpSupport: 125, price: 70, year: 2015 },
        { id: 'cooler-air-high', name: 'Noctua NH-D15', tdpSupport: 250, price: 250, year: 2014 },
        { id: 'cooler-aio-240', name: 'AIO 240mm Liquid', tdpSupport: 200, price: 300, year: 2019 },
        { id: 'cooler-aio-360', name: 'AIO 360mm Liquid', tdpSupport: 300, price: 450, year: 2021 },
    ]
};

// ==================== Helper Functions ====================
function populateSelectOptions(selectId, items, filterFn = null, keepSelection = true) {
    const select = document.getElementById(selectId);
    if (!select) return;
    const currentValue = keepSelection ? select.value : '';
    select.innerHTML = '<option value="">-- اختر --</option>';
    const filtered = filterFn ? items.filter(filterFn) : items;
    filtered.forEach(item => {
        const opt = document.createElement('option');
        opt.value = item.id;
        opt.textContent = `${item.name} (${item.price} SAR)`;
        select.appendChild(opt);
    });
    if (keepSelection && currentValue) {
        const exists = Array.from(select.options).some(o => o.value === currentValue);
        if (exists) select.value = currentValue;
    }
}

function populateAllSelects() {
    populateSelectOptions('cpuSelect', partsDB.cpus, null, false);
    populateSelectOptions('moboSelect', partsDB.motherboards, null, false);
    populateSelectOptions('gpuSelect', partsDB.gpus, null, false);
    populateSelectOptions('ramSelect', partsDB.rams, null, false);
    populateSelectOptions('storageSelect', partsDB.storages, null, false);
    populateSelectOptions('psuSelect', partsDB.psus, null, false);
    populateSelectOptions('caseSelect', partsDB.cases, null, false);
    populateSelectOptions('coolerSelect', partsDB.coolers, null, false);
    populateSelectOptions('finderCpuSelect', partsDB.cpus, null, false);
    populateSelectOptions('finderMoboSelect', partsDB.motherboards, null, false);
}

// ==================== Live Search ====================
function setupSearchListeners() {
    document.querySelectorAll('.part-search').forEach(input => {
        input.addEventListener('input', function() {
            const targetId = this.getAttribute('data-target');
            const searchText = this.value.toLowerCase().trim();
            const select = document.getElementById(targetId);
            if (!select) return;
            Array.from(select.options).forEach(opt => {
                if (opt.value === '') return;
                opt.style.display = (searchText === '' || opt.textContent.toLowerCase().includes(searchText)) ? '' : 'none';
            });
        });
    });
}

// ==================== Smart Compatibility Filtering ====================
function updateDependentSelects(changedId) {
    const cpuId = document.getElementById('cpuSelect').value;
    const moboId = document.getElementById('moboSelect').value;
    const cpu = cpuId ? partsDB.cpus.find(c => c.id === cpuId) : null;
    const mobo = moboId ? partsDB.motherboards.find(m => m.id === moboId) : null;

    if (changedId === 'cpuSelect' && cpu) {
        populateSelectOptions('moboSelect', partsDB.motherboards, m => m.socket === cpu.socket, true);
    } else if (changedId === 'moboSelect' && mobo) {
        populateSelectOptions('cpuSelect', partsDB.cpus, c => c.socket === mobo.socket, true);
        populateSelectOptions('ramSelect', partsDB.rams, r => r.memoryType === mobo.memoryType, true);
    }

    if (cpu && mobo) {
        populateSelectOptions('ramSelect', partsDB.rams, r => r.memoryType === mobo.memoryType, true);
    } else if (cpu && !mobo) {
        populateSelectOptions('moboSelect', partsDB.motherboards, m => m.socket === cpu.socket, true);
        populateSelectOptions('ramSelect', partsDB.rams, null, true);
    } else if (!cpu && mobo) {
        populateSelectOptions('cpuSelect', partsDB.cpus, c => c.socket === mobo.socket, true);
        populateSelectOptions('ramSelect', partsDB.rams, r => r.memoryType === mobo.memoryType, true);
    }
}

function setupFilteringListeners() {
    document.getElementById('cpuSelect').addEventListener('change', () => updateDependentSelects('cpuSelect'));
    document.getElementById('moboSelect').addEventListener('change', () => updateDependentSelects('moboSelect'));
    document.getElementById('resetBuildBtn').addEventListener('click', () => {
        populateSelectOptions('cpuSelect', partsDB.cpus, null, false);
        populateSelectOptions('moboSelect', partsDB.motherboards, null, false);
        populateSelectOptions('gpuSelect', partsDB.gpus, null, false);
        populateSelectOptions('ramSelect', partsDB.rams, null, false);
        populateSelectOptions('storageSelect', partsDB.storages, null, false);
        populateSelectOptions('psuSelect', partsDB.psus, null, false);
        populateSelectOptions('caseSelect', partsDB.cases, null, false);
        populateSelectOptions('coolerSelect', partsDB.coolers, null, false);
        document.querySelectorAll('.part-search').forEach(i => i.value = '');
        document.querySelectorAll('.selected-info').forEach(el => el.innerHTML = '');
        document.getElementById('compatibilityResult').innerHTML = '';
        document.getElementById('totalPricePanel').style.display = 'none';
    });
}

// ==================== Compatibility Check ====================
function checkCompatibility() {
    const cpu = partsDB.cpus.find(c => c.id === document.getElementById('cpuSelect').value);
    const mobo = partsDB.motherboards.find(m => m.id === document.getElementById('moboSelect').value);
    const gpu = partsDB.gpus.find(g => g.id === document.getElementById('gpuSelect').value);
    const ram = partsDB.rams.find(r => r.id === document.getElementById('ramSelect').value);
    const storage = partsDB.storages.find(s => s.id === document.getElementById('storageSelect').value);
    const psu = partsDB.psus.find(p => p.id === document.getElementById('psuSelect').value);
    const caseItem = partsDB.cases.find(c => c.id === document.getElementById('caseSelect').value);
    const cooler = partsDB.coolers.find(c => c.id === document.getElementById('coolerSelect').value);

    if (!cpu || !mobo || !ram || !storage || !psu || !caseItem) {
        document.getElementById('compatibilityResult').innerHTML = '<p class="msg-error">الرجاء اختيار CPU, Motherboard, RAM, Storage, PSU, Case</p>';
        document.getElementById('totalPricePanel').style.display = 'none';
        return;
    }

    let msgs = [], total = 0, ok = true;
    if (cpu.socket === mobo.socket) msgs.push('✅ توافق المعالج والمذربورد');
    else { msgs.push('❌ عدم توافق المقبس'); ok = false; }
    if (ram.memoryType === mobo.memoryType) msgs.push('✅ توافق الرام');
    else { msgs.push('❌ الرام غير متوافقة'); ok = false; }
    const tdp = cpu.tdp + (gpu ? gpu.tdp : 80) + 50;
    if (psu.wattage >= tdp + 100) msgs.push('✅ مزود الطاقة كافٍ');
    else msgs.push('⚠️ مزود الطاقة قد لا يكفي');
    const formMap = { 'Mini-ITX':1, 'Micro-ATX':2, 'ATX':3, 'E-ATX':4 };
    if (formMap[mobo.formFactor] <= formMap[caseItem.formFactor]) msgs.push('✅ حجم الكيس مناسب');
    else { msgs.push('❌ المذربورد لا يناسب الكيس'); ok = false; }
    [cpu,mobo,gpu,ram,storage,psu,caseItem,cooler].forEach(p => { if(p) total += p.price; });
    document.getElementById('compatibilityResult').innerHTML = msgs.join('<br>');
    document.getElementById('totalPricePanel').style.display = 'inline-block';
    document.getElementById('totalPricePanel').innerHTML = `<i class="fas fa-tag"></i> الإجمالي: <strong>${total} ريال</strong>`;
}

// ==================== Budget Build ====================
function buildByBudget(budget) {
    const sorted = [...partsDB.cpus].sort((a,b) => (b.year||0)-(a.year||0));
    let best = null, bestYear = -1;
    for (let cpu of sorted) {
        if (cpu.price > budget * 0.4) continue;
        for (let mobo of partsDB.motherboards.filter(m => m.socket === cpu.socket)) {
            for (let ram of partsDB.rams.filter(r => r.memoryType === mobo.memoryType)) {
                for (let storage of partsDB.storages) {
                    for (let gpu of partsDB.gpus) {
                        if (cpu.price+mobo.price+ram.price+storage.price+gpu.price > budget*0.85) continue;
                        const tdp = cpu.tdp + gpu.tdp + 50;
                        const psu = partsDB.psus.filter(p => p.wattage >= tdp+100).sort((a,b)=>a.price-b.price)[0];
                        if (!psu) continue;
                        const caseItem = partsDB.cases.find(c => {
                            const fm = {'Mini-ITX':1,'Micro-ATX':2,'ATX':3,'E-ATX':4};
                            return fm[mobo.formFactor] <= fm[c.formFactor];
                        }) || partsDB.cases[0];
                        const cooler = partsDB.coolers.find(c => c.tdpSupport >= cpu.tdp) || partsDB.coolers[0];
                        const total = cpu.price+mobo.price+ram.price+storage.price+gpu.price+psu.price+caseItem.price+cooler.price;
                        if (total <= budget) {
                            const y = (cpu.year||0)+(gpu.year||0);
                            if (!best || y > bestYear || (y===bestYear && total>best.total)) {
                                best = {cpu,mobo,ram,storage,gpu,psu,case:caseItem,cooler,total};
                                bestYear = y;
                            }
                        }
                    }
                }
            }
        }
    }
    const div = document.getElementById('budgetResult');
    if (!best) { div.innerHTML = '<p class="msg-error">لا توجد تجميعة مناسبة.</p>'; return; }
    const b = best;
    div.innerHTML = `<h3>أفضل تجميعة عصرية بـ ${budget} SAR</h3><ul>
        <li>معالج: ${b.cpu.name} - ${b.cpu.price} SAR</li>
        <li>مذربورد: ${b.mobo.name} - ${b.mobo.price} SAR</li>
        <li>رام: ${b.ram.name} - ${b.ram.price} SAR</li>
        <li>تخزين: ${b.storage.name} - ${b.storage.price} SAR</li>
        <li>كرت شاشة: ${b.gpu.name} - ${b.gpu.price} SAR</li>
        <li>مزود طاقة: ${b.psu.name} - ${b.psu.price} SAR</li>
        <li>كيس: ${b.case.name} - ${b.case.price} SAR</li>
        <li>مبرد: ${b.cooler.name} - ${b.cooler.price} SAR</li>
    </ul><p><strong>الإجمالي: ${b.total} ريال</strong></p>`;
}

// ==================== Finder ====================
function findMobosForCpu() {
    const cpu = partsDB.cpus.find(c => c.id === document.getElementById('finderCpuSelect').value);
    const div = document.getElementById('moboResults');
    if (!cpu) { div.innerHTML = '<p>اختر معالجاً</p>'; return; }
    const list = partsDB.motherboards.filter(m => m.socket === cpu.socket);
    div.innerHTML = list.length ? '<ul>'+list.map(m => `<li>${m.name} (${m.memoryType}) - ${m.price} SAR</li>`).join('')+'</ul>' : '<p>لا توجد مذربوردات.</p>';
}
function findCpusForMobo() {
    const mobo = partsDB.motherboards.find(m => m.id === document.getElementById('finderMoboSelect').value);
    const div = document.getElementById('cpuResults');
    if (!mobo) { div.innerHTML = '<p>اختر مذربورداً</p>'; return; }
    const list = partsDB.cpus.filter(c => c.socket === mobo.socket);
    div.innerHTML = list.length ? '<ul>'+list.map(c => `<li>${c.name} - ${c.price} SAR</li>`).join('')+'</ul>' : '<p>لا توجد معالجات.</p>';
}

// ==================== Init ====================
document.addEventListener('DOMContentLoaded', () => {
    populateAllSelects();
    setupSearchListeners();
    setupFilteringListeners();
    document.getElementById('themeToggle').addEventListener('click', () => document.body.classList.toggle('dark-mode'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', function() {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        document.getElementById(this.dataset.tab).classList.add('active');
    }));
    document.getElementById('checkCompatibilityBtn').addEventListener('click', checkCompatibility);
    document.getElementById('buildByBudgetBtn').addEventListener('click', () => {
        const budget = parseInt(document.getElementById('budgetInput').value);
        if (isNaN(budget) || budget < 500) alert('الميزانية 500 ريال فأكثر');
        else buildByBudget(budget);
    });
    document.querySelectorAll('.preset-btn').forEach(btn => btn.addEventListener('click', () => {
        document.getElementById('budgetInput').value = btn.dataset.budget;
        buildByBudget(parseInt(btn.dataset.budget));
    }));
    document.getElementById('findMoboBtn').addEventListener('click', findMobosForCpu);
    document.getElementById('findCpuBtn').addEventListener('click', findCpusForMobo);

    // تسجيل Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => {
                console.log('Service Worker registered with scope:', registration.scope);
            })
            .catch(error => {
                console.error('Service Worker registration failed:', error);
            });
    });
}
});