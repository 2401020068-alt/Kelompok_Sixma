document.addEventListener('DOMContentLoaded', () => {

    // --- Mengambil Elemen-elemen HTML ---
    const phoneInput = document.getElementById('phone-input');
    const validateBtn = document.getElementById('validate-btn');
    const resetBtn = document.getElementById('reset-btn');
    const verboseCheck = document.getElementById('verbose-check');
    const stepsContainer = document.getElementById('steps-container');
    const stepsOutput = document.getElementById('steps-output');
    const resultMsg = document.getElementById('result-message');

    // --- PERUBAHAN 1: Objek Kode Negara ---
    // Diubah dari string ("Nama") menjadi array string (["Nama1", "Nama2"])
    // Ini memungkinkan satu kode (seperti "1") untuk menyimpan banyak negara.
    const countryCodes = {
        //Asia (existing)
        "93": ["Afghanistan"],
        "374": ["Armenia"],
        "994": ["Azerbaijan"],
        "973": ["Bahrain"],
        "880": ["Bangladesh"],
        "975": ["Bhutan"],
        "673": ["Brunei Darussalam"],
        "855": ["Cambodia"],
        "86": ["Tiongkok (China)"],
        "357": ["Cyprus"],
        "670": ["East Timor"],
        "20": ["Egypt"],
        "995": ["Georgia"],
        "852": ["Hong Kong (China)"],
        "91": ["India"],
        "62": ["Indonesia"],
        "98": ["Iran"],
        "964": ["Iraq"],
        "972": ["Israel"],
        "81": ["Japan"],
        "962": ["Jordan"],
        "965": ["Kuwait"],
        "996": ["Kyrgyzstan"],
        "856": ["Laos"],
        "60": ["Malaysia"],
        "960": ["Maldives"],
        "976": ["Mongolia"],
        "95": ["Myanmar"],
        "850": ["North Korea"],
        "63": ["Philippines"],
        "7": ["Russia", "Kazakhstan"], // <--- DIUBAH MENJADI ARRAY
        "966": ["Saudi Arabia"],
        "65": ["Singapore"],
        "66": ["Thailand"],
        "84": ["Vietnam"],
        
        //Amerika Utara
        "1": ["United States", "Canada"], // <--- DIUBAH MENJADI ARRAY
        
        //Karibia
        "1242": ["Bahamas"],
        "1246": ["Barbados"],
        "1264": ["Anguilla"],
        "1268": ["Antigua and Barbuda"],
        "1284": ["British Virgin Islands"],
        "1340": ["US Virgin Islands"],
        "1345": ["Cayman Islands"],
        "1441": ["Bermuda"],
        "1473": ["Grenada"],
        "1649": ["Turks and Caicos"],
        "1664": ["Montserrat"],
        "1670": ["Northern Mariana Islands"],
        "1671": ["Guam"],
        "1684": ["American Samoa"],
        "1758": ["Saint Lucia"],
        "1767": ["Dominica"],
        "1784": ["Saint Vincent and the Grenadines"],
        "1849": ["Dominican Republic"],
        "1868": ["Trinidad and Tobago"],
        "1869": ["Saint Kitts and Nevis"],
        "1876": ["Jamaica"],
        "1939": ["Puerto Rico"],
        
        //Amerika Tengah
        "501": ["Belize"],
        "502": ["Guatemala"],
        "503": ["El Salvador"],
        "504": ["Honduras"],
        "505": ["Nicaragua"],
        "506": ["Costa Rica"],
        "507": ["Panama"],
        
        //Amerika Selatan
        "51": ["Peru"],
        "52": ["Mexico"],
        "53": ["Cuba"],
        "54": ["Argentina"],
        "55": ["Brazil"],
        "56": ["Chile"],
        "57": ["Colombia"],
        "58": ["Venezuela"],
        "59": ["Suriname"],
        "591": ["Bolivia"],
        "592": ["Guyana"],
        "593": ["Ecuador"],
        "594": ["French Guiana"],
        "595": ["Paraguay"],
        "596": ["Martinique"],
        "598": ["Uruguay"],
        
        //Eropa
        "43": ["Austria"],
        "32": ["Belgium"],
        "387": ["Bosnia and Herzegovina"],
        "359": ["Bulgaria"],
        "385": ["Croatia"],
        "420": ["Czech Republic"],
        "45": ["Denmark"],
        "372": ["Estonia"], // <--- KODE SAMA DENGAN Estonia, tapi beda negara
        "358": ["Finland"],
        "33": ["France"],
        "49": ["Germany"],
        "30": ["Greece"],
        "36": ["Hungary"],
        "354": ["Iceland"],
        "353": ["Ireland"],
        "39": ["Italy", "Vatican City"], // <--- DIGABUNG & DIUBAH MENJADI ARRAY
        "371": ["Latvia"],
        "423": ["Liechtenstein"],
        "370": ["Lithuania"],
        "352": ["Luxembourg"],
        "356": ["Malta"],
        "373": ["Moldova"],
        "377": ["Monaco"],
        "382": ["Montenegro"],
        "31": ["Netherlands"],
        "389": ["North Macedonia"],
        "47": ["Norway"],
        "48": ["Poland"],
        "351": ["Portugal"],
        "40": ["Romania"],
        "378": ["San Marino"],
        "381": ["Serbia"],
        "421": ["Slovakia"],
        "386": ["Slovenia"],
        "34": ["Spain"],
        "46": ["Sweden"],
        "41": ["Switzerland"],
        "90": ["Turkey"], 
        "380": ["Ukraine"],
        "44": ["United Kingdom"],
        "355": ["Albania"],
        "376": ["Andorra"],
        "375": ["Belarus"],
        "379": ["Vatican City (alternate code)"], // <--- BIARKAN SAJA
    
        //Afrika
        "213": ["Algerian"],
        "244": ["Angola"],
        "229": ["Benin"],
        "267": ["Botswana"],
        "226": ["Burkina Faso"],
        "257": ["Burundi"],
        "237": ["Cameroon"],
        "238": ["Cape Verde"],
        "236": ["Central African Republic"],
        "235": ["Chad"],
        "269": ["Comoros"],
        "242": ["Congo (Republic of the Congo)"],
        "243": ["Congo (Democratic Republic of the Congo)"],
        "253": ["Djibouti"],
        "240": ["Equatorial Guinea"],
        "291": ["Eritrea"],
        "251": ["Ethiopia"],
        "241": ["Gabon"],
        "220": ["Gambia"],
        "233": ["Ghana"],
        "224": ["Guinea"],
        "245": ["Guinea-Bissau"],
        "225": ["Ivory Coast (Côte d'Ivoire)"],
        "254": ["Kenya"],
        "266": ["Lesotho"],
        "231": ["Liberia"],
        "218": ["Libya"],
        "261": ["Madagascar"],
        "265": ["Malawi"],
        "223": ["Mali"],
        "222": ["Mauritania"],
        "230": ["Mauritius"],
        "212": ["Morocco"],
        "258": ["Mozambique"],
        "264": ["Namibia"],
        "227": ["Niger"],
        "234": ["Nigeria"],
        "250": ["Rwanda"],
        "290": ["Saint Helena"],
        "239": ["Santo Tomé y Príncipe"],
        "221": ["Senegal"],
        "248": ["Seychelles"],
        "232": ["Sierra Leone"],
        "252": ["Somalia"],
        "27": ["South Africa"],
        "211": ["South Sudan"],
        "249": ["Sudan"],
        "268": ["Eswatini (Swaziland)"],
        "255": ["Tanzania"],
        "228": ["Togo"],
        "216": ["Tunasia"],
        "256": ["Uganda"],
        "260": ["Zambia"],
        "263": ["Zimbabwe"],
    
        //Oseania
        "61": ["Australia"],
        "64": ["New Zealand"],
        "675": ["Papua Nugini"],
        "676": ["Tonga"],
        "677": ["Solomon Islands"],
        "678": ["Vanuatu"],
        "679": ["Fiji"],
        "680": ["Palau"],
        "681": ["Wallis and Futuna"],
        "682": ["Cook Islands"],
        "683": ["Niue"],
        "685": ["Samoa"],
        "686": ["Kiribati"],
        "687": ["New Caledonia"],
        "688": ["Tuvalu"],
        "689": ["French Polynesia"],
        "690": ["Tokelau"],
        "691": ["Federated States of Micronesia"],
        "692": ["Marshall Islands"]
    };

    // --- KONVERSI LENGKAP DARI transitions.py ---
    // (Tidak ada perubahan di bagian ini)
    const transitions = {
        'q0': {
            '+': ['+', 'R', 'q1']
        },
        'q1': {
            '0': ['0', 'R', 'q1'], '1': ['1', 'R', 'q1'], '2': ['2', 'R', 'q1'],
            '3': ['3', 'R', 'q1'], '4': ['4', 'R', 'q1'], '5': ['5', 'R', 'q1'],
            '6': ['6', 'R', 'q1'], '7': ['7', 'R', 'q1'], '8': ['8', 'R', 'q1'],
            '9': ['9', 'R', 'q1'],
            ' ': [' ', 'R', 'q2'] // Transisi ke q2 saat spasi
        },
        'q2': {
            '0': ['0', 'R', 'q2'], '1': ['1', 'R', 'q2'], '2': ['2', 'R', 'q2'],
            '3': ['3', 'R', 'q2'], '4': ['4', 'R', 'q2'], '5': ['5', 'R', 'q2'],
            '6': ['6', 'R', 'q2'], '7': ['7', 'R', 'q2'], '8': ['8', 'R', 'q2'],
            '9': ['9', 'R', 'q2'],
            '_': ['_', 'R', 'q_accept'] // Transisi ke accept saat 'blank'
        }
    };

    // --- SIMULATOR TURING MACHINE (dari turing_machine.py) ---
    // (Tidak ada perubahan di bagian ini)
    function runTuringMachine(input, verbose = false) {
        let tape = Array.from(input);
        if (tape.length === 0) tape = ['_']; 
        tape.push('_'); 
        
        let head = 0;
        let state = 'q0'; 
        const accept_state = 'q_accept';
        const reject_state = 'q_reject';

        let stepsLog = ""; 
        let stepCount = 0;
        const maxSteps = 500; 

        function getTapeString() {
            let tapeStr = "";
            for(let i=0; i < tape.length; i++) {
                if (i === head) {
                    tapeStr += `[${tape[i]}]`; 
                } else {
                    tapeStr += tape[i];
                }
            }
            return tapeStr.replace(/\[_\]$/, '_').replace(/_$/, ''); 
        }

        while (state !== accept_state && state !== reject_state) {
            if (stepCount++ > maxSteps) {
                state = reject_state; 
                if (verbose) stepsLog += `REJECT: Melebihi batas ${maxSteps} langkah (kemungkinan infinite loop)\n`;
                break;
            }

            let symbol = tape[head];

            if (verbose) {
                stepsLog += `Langkah ${stepCount-1}: State: ${state}, Tape: ${getTapeString()}\n`;
            }

            let instruction;
            if (transitions[state] && transitions[state][symbol]) {
                instruction = transitions[state][symbol];
            } else {
                state = reject_state;
                if (verbose) stepsLog += `-> REJECT: Tidak ada transisi untuk (State: ${state}, Simbol: '${symbol}')\n`;
                continue; 
            }

            const [new_symbol, move, new_state] = instruction;
            tape[head] = new_symbol;
            state = new_state;

            if (move === 'R') {
                head++;
                if (head === tape.length) {
                    tape.push('_');
                }
            } else if (move === 'L') {
                head--;
                if (head < 0) head = 0; 
            }
        }
        
        if (verbose) {
            if (state === accept_state) {
                stepsLog += `FINAL: State: ${accept_state}. DITERIMA.`;
            } else {
                stepsLog += `FINAL: State: ${reject_state}. DITOLAK.`;
            }
        }

        return {
            accepted: (state === accept_state),
            log: stepsLog
        };
    }

    // --- PERUBAHAN 2: Fungsi Deteksi Negara ---
    // Sekarang mengembalikan ARRAY negara, atau array kosong jika tidak ditemukan.
    function detectCountry(phoneNumber) {
        const codePart = phoneNumber.split(' ')[0].substring(1); // Misal: "+62 123" -> "62"
        for (let length = 3; length >= 1; length--) {
            if (codePart.length < length) continue;
            const prefix = codePart.substring(0, length);
            if (countryCodes[prefix]) {
                // Di sini, 'countryCodes[prefix]' akan mengembalikan array, yang sesuai dengan logika yang sudah Anda buat!
                return countryCodes[prefix]; 
            }
        }
        return []; // Mengembalikan array kosong jika tidak ditemukan
    }

    // --- Event Handlers (Diperbarui) ---

    function handleValidation() {
        const number = phoneInput.value.trim();
        const showVerbose = verboseCheck.checked;

        stepsOutput.textContent = '';
        resultMsg.innerHTML = '';

        const result = runTuringMachine(number, showVerbose);

        if (showVerbose) {
            stepsContainer.style.display = 'block'; 
            stepsOutput.textContent = result.log; 
        } else {
            stepsContainer.style.display = 'none'; 
        }
        
        // --- PERUBAHAN 3: Logika Tampilan Hasil ---
        // Diperbarui untuk menangani ARRAY negara dan menampilkan BANYAK bendera.
        if (result.accepted) {
            const countries = detectCountry(number); // 'countries' adalah array
            
            let allFlagsHTML = '';
            let allCountriesText = '';

            if (countries.length > 0) {
                // 1. Buat gabungan nama negara
                allCountriesText = countries.join(' / '); // Misal: "United States / Canada"

                // 2. Loop untuk membuat HTML setiap bendera
                countries.forEach(countryName => {
                    // Bersihkan nama negara untuk nama file (sama seperti kode Anda sebelumnya)
                    const flagFileName = countryName.split('/')[0].split(' (')[0].trim();
                    const flagPath = `gambar/${flagFileName}.jpg`;
                    
                    // Tambahkan tag <img> ke string HTML
                    allFlagsHTML += `<img src="${flagPath}" alt="Bendera ${flagFileName}" class="country-flag-large">`;
                });

            } else {
                // Jika format valid tapi kode negara tidak ada di daftar
                allCountriesText = "Kode negara tidak dikenal";
                allFlagsHTML = ''; // Tidak ada bendera
            }
            
            // 3. Buat HTML untuk blok teks
            const textBlockHTML = `
                <div class="result-text-block">
                    <span>✅ Nomor telepon diterima (format valid).</span>
                    <span>🌍 Negara asal: ${allCountriesText}</span>
                </div>
            `;

            // 4. Gabungkan dalam satu kontainer flex baru
            // 'allFlagsHTML' sekarang bisa berisi satu, banyak, atau tidak ada bendera
            resultMsg.innerHTML = `
                <div class="result-container-flex">
                    ${allFlagsHTML}
                    ${textBlockHTML}
                </div>
            `;
            
            resultMsg.style.color = 'green';
            
        } else {
            resultMsg.innerHTML = '❌ Nomor telepon ditolak (format tidak valid).<br>Pastikan format: +[kode] [nomor]';
            resultMsg.style.color = 'red';
        }
    }

    function handleReset() {
        phoneInput.value = ''; 
        resultMsg.innerHTML = ''; 
        verboseCheck.checked = false;
        
        stepsContainer.style.display = 'none'; 
        stepsOutput.textContent = '';
    }

    // Menambahkan 'listener' ke tombol
    if (validateBtn && resetBtn) {
        validateBtn.addEventListener('click', handleValidation);
        resetBtn.addEventListener('click', handleReset);
    }

});