const store = {
            role: 'admin',
            page: 'dashboard',
            chartPeriod: '6m',
            kosProfile: {
                nama: '',
                alamat: '',
                wifi: '',
                wifiPass: '',
                rekening: ''
            },
            rooms: [],
            tenants: [],
            payments: [],
            adminActivities: [],
            adminReminders: [],
            announcements: [],
            tenantBill: {
                nominal: 0,
                bulan: '',
                paid: false
            },
            notifications: []
        };

        function seedRooms() { store.rooms = []; }
        seedRooms();

        function formatRp(n) {
            return 'Rp ' + Number(n).toLocaleString('id-ID');
        }

        function getSummary() {
            const total = store.rooms.length;
            const terisi = store.rooms.filter(r => r.status === 'Terisi').length;
            const kosong = total - terisi;
            const pendapatan = store.payments.filter(p => p.status === 'Lunas').reduce((a, b) => a + b.nominal, 0);
            const persen = total ? Math.round((terisi / total) * 100) : 0;
            return { total, terisi, kosong, pendapatan, persen };
        }

        function svgBannerHouse() {
            return `
            <svg viewBox="0 0 360 190" class="w-[250px] sm:w-[300px] lg:w-[330px] h-auto select-none pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="52" cy="148" r="24" fill="#7D4EE6" fill-opacity="0.65"/>
                <circle cx="28" cy="160" r="18" fill="#6A3EDC" fill-opacity="0.7"/>
                <circle cx="318" cy="126" r="28" fill="#7244E3"/>
                <circle cx="340" cy="148" r="20" fill="#5F34C8"/>
                <rect x="316" y="138" width="4" height="36" fill="#3B1A63"/>
                <rect x="50" y="152" width="4" height="24" fill="#3B1A63"/>
                <path d="M48 45L50 50L55 52L50 54L48 59L46 54L41 52L46 50L48 45Z" fill="#F3EAFD" fill-opacity="0.75"/>
                <path d="M122 30L123.5 33.5L127 35L123.5 36.5L122 40L120.5 36.5L117 35L120.5 33.5L122 30Z" fill="#FFFFFF" fill-opacity="0.7"/>
                <circle cx="275" cy="36" r="2.5" fill="#FFFFFF" fill-opacity="0.6"/>
                <rect x="78" y="96" width="84" height="80" rx="3" fill="#E8DEFC"/>
                <path d="M70 98L120 66L168 98H70Z" fill="#5A32B5"/>
                <rect x="94" y="110" width="16" height="20" rx="2" fill="#7B3FE4" stroke="#FAF8FF" stroke-width="1.5"/>
                <rect x="122" y="110" width="16" height="20" rx="2" fill="#7B3FE4" stroke="#FAF8FF" stroke-width="1.5"/>
                <rect x="94" y="140" width="16" height="20" rx="2" fill="#7B3FE4" stroke="#FAF8FF" stroke-width="1.5"/>
                <rect x="122" y="140" width="16" height="20" rx="2" fill="#7B3FE4" stroke="#FAF8FF" stroke-width="1.5"/>
                <rect x="154" y="68" width="128" height="108" rx="4" fill="#FAF7FF"/>
                <rect x="154" y="68" width="22" height="108" fill="#EADFFB"/>
                <path d="M142 70L218 18L294 70H142Z" fill="#4B249E"/>
                <path d="M155 70L218 27L281 70H155Z" fill="#643AC5"/>
                <rect x="210" y="42" width="16" height="16" rx="2" fill="#F3EAFD" stroke="#4B249E" stroke-width="2"/>
                <line x1="218" y1="42" x2="218" y2="58" stroke="#4B249E" stroke-width="1.5"/>
                <g fill="#6B39AF" stroke="#E5D6FC" stroke-width="1.5">
                    <rect x="180" y="84" width="17" height="24" rx="2"/>
                    <rect x="209" y="84" width="17" height="24" rx="2"/>
                    <rect x="238" y="84" width="17" height="24" rx="2"/>
                </g>
                <g stroke="#FAF7FF" stroke-width="1.2">
                    <line x1="188.5" y1="84" x2="188.5" y2="108"/>
                    <line x1="180" y1="96" x2="197" y2="96"/>
                    <line x1="217.5" y1="84" x2="217.5" y2="108"/>
                    <line x1="209" y1="96" x2="226" y2="96"/>
                    <line x1="246.5" y1="84" x2="246.5" y2="108"/>
                    <line x1="238" y1="96" x2="255" y2="96"/>
                </g>
                <rect x="180" y="124" width="17" height="24" rx="2" fill="#6B39AF" stroke="#E5D6FC" stroke-width="1.5"/>
                <rect x="238" y="124" width="17" height="24" rx="2" fill="#6B39AF" stroke="#E5D6FC" stroke-width="1.5"/>
                <rect x="207" y="126" width="22" height="50" rx="3" fill="#5227A8"/>
                <circle cx="224" cy="152" r="2.2" fill="#FBBF24"/>
                <rect x="201" y="172" width="34" height="5" rx="1.5" fill="#CDB5F5"/>
                <circle cx="154" cy="168" r="14" fill="#7547E0"/>
                <circle cx="172" cy="172" r="10" fill="#885AEF"/>
                <circle cx="278" cy="166" r="16" fill="#7547E0"/>
                <circle cx="295" cy="172" r="11" fill="#5E31CD"/>
            </svg>`;
        }

        function svgClipboardCoins() {
            return `
            <svg viewBox="0 0 210 210" class="w-44 sm:w-52 h-auto select-none pointer-events-none drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="115" cy="115" r="78" fill="#DDD0FC" fill-opacity="0.55"/>
                <rect x="52" y="34" width="108" height="142" rx="14" transform="rotate(-6 52 34)" fill="#7B3FE4"/>
                <rect x="61" y="44" width="90" height="122" rx="9" transform="rotate(-6 61 44)" fill="#FAF7FF"/>
                <rect x="86" y="26" width="38" height="14" rx="5" transform="rotate(-6 86 26)" fill="#5227A8"/>
                <circle cx="105" cy="31" r="3" fill="#E5D6FC"/>
                <rect x="76" y="64" width="10" height="10" rx="2.5" transform="rotate(-6 76 64)" fill="#A886F4"/>
                <rect x="92" y="65" width="46" height="5" rx="2.5" transform="rotate(-6 92 65)" fill="#CDB5F5"/>
                <rect x="78" y="84" width="10" height="10" rx="2.5" transform="rotate(-6 78 84)" fill="#A886F4"/>
                <rect x="94" y="85" width="42" height="5" rx="2.5" transform="rotate(-6 94 85)" fill="#CDB5F5"/>
                <circle cx="112" cy="126" r="22" fill="#34A853"/>
                <path d="M103 126.5L109 132.5L122 119.5" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                <ellipse cx="52" cy="168" rx="16" ry="6" fill="#D97706"/>
                <rect x="36" y="152" width="32" height="16" fill="#F59E0B"/>
                <ellipse cx="52" cy="152" rx="16" ry="6" fill="#FBBF24"/>
                <ellipse cx="52" cy="144" rx="16" ry="6" fill="#FCD34D"/>
                <ellipse cx="152" cy="174" rx="18" ry="7" fill="#D97706"/>
                <rect x="134" y="162" width="36" height="12" fill="#F59E0B"/>
                <ellipse cx="152" cy="162" rx="18" ry="7" fill="#FCD34D"/>
                <circle cx="176" cy="164" r="18" fill="#F59E0B"/>
                <circle cx="176" cy="164" r="14" fill="#FCD34D"/>
                <text x="176" y="169" text-anchor="middle" fill="#B45309" font-size="16" font-weight="800" font-family="Plus Jakarta Sans">$</text>
            </svg>`;
        }

        const menusByRole = {
            admin: [
                { id: 'dashboard', label: 'Dashboard', icon: 'home' },
                { id: 'kamar', label: 'Data Kamar', icon: 'door-open' },
                { id: 'penghuni', label: 'Data Penghuni', icon: 'users' },
                { id: 'pembayaran', label: 'Pembayaran', icon: 'wallet' },
                { id: 'laporan', label: 'Laporan', icon: 'file-bar-chart' },
                { id: 'pengaturan', label: 'Pengaturan', icon: 'settings' }
            ],
            pemilik: [
                { id: 'dashboard', label: 'Dashboard', icon: 'home' },
                { id: 'kamar', label: 'Data Kamar', icon: 'door-open' },
                { id: 'penghuni', label: 'Data Penghuni', icon: 'users' },
                { id: 'pembayaran', label: 'Pembayaran', icon: 'wallet' },
                { id: 'laporan', label: 'Laporan', icon: 'file-bar-chart' },
                { id: 'pengaturan', label: 'Pengaturan', icon: 'settings' }
            ],
            penghuni: [
                { id: 'dashboard', label: 'Dashboard', icon: 'home' },
                { id: 'kamar', label: 'Data Kamar', icon: 'door-open' },
                { id: 'pembayaran', label: 'Riwayat Pembayaran', icon: 'receipt' }
            ]
        };

        function notify(msg, ok = true) {
            const box = document.getElementById('toast-box');
            const el = document.createElement('div');
            el.className = `${ok ? 'bg-[#5C2D91] border-purple-400' : 'bg-rose-600 border-rose-300'} text-white px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold flex items-center gap-2.5 pointer-events-auto anim-enter`;
            el.innerHTML = `<i data-lucide="${ok ? 'check-circle-2' : 'alert-circle'}" class="w-4 h-4 text-purple-300"></i><span>${msg}</span>`;
            box.appendChild(el);
            lucide.createIcons();
            setTimeout(() => el.remove(), 3000);
        }

        function toggleSidebar() {
            document.getElementById('app-sidebar').classList.toggle('-translate-x-full');
            document.getElementById('mobile-backdrop').classList.toggle('hidden');
        }

        function toggleRoleMenu() {
            document.getElementById('role-menu').classList.toggle('hidden');
        }

        function toggleNotifPanel() {
            document.getElementById('notif-panel').classList.toggle('hidden');
            renderNotifList();
        }

        function clearNotifs() {
            store.notifications.forEach(n => n.unread = false);
            renderNotifList();
            notify('Semua notifikasi telah dibaca');
        }

        function renderNotifList() {
            const unread = store.notifications.filter(n => n.unread).length;
            document.getElementById('bell-dot').classList.toggle('hidden', unread === 0);
            document.getElementById('notif-items').innerHTML = store.notifications.map(n => `
                <div class="p-2.5 rounded-xl ${n.unread ? 'bg-purple-50 border border-purple-100' : 'bg-slate-50'}">
                    <p class="font-semibold text-sim-textDark">${n.text}</p>
                    <span class="text-[10px] text-sim-textMuted">${n.time}</span>
                </div>
            `).join('');
        }

        document.addEventListener('click', (e) => {
            if (!e.target.closest('#role-menu') && !e.target.closest('[onclick="toggleRoleMenu()"]')) {
                document.getElementById('role-menu').classList.add('hidden');
            }
            if (!e.target.closest('#notif-panel') && !e.target.closest('[onclick="toggleNotifPanel()"]')) {
                document.getElementById('notif-panel').classList.add('hidden');
            }
        });

        function changeRole(newRole) {
            store.role = newRole;
            store.page = 'dashboard';
            document.getElementById('role-menu').classList.add('hidden');

            const names = { admin: 'Admin', pemilik: 'Pemilik', penghuni: 'Penghuni' };
            document.getElementById('header-role-text').textContent = names[newRole];

            ['admin', 'pemilik', 'penghuni'].forEach(r => {
                document.getElementById('check-' + r).classList.toggle('hidden', r !== newRole);
            });

            renderNav();
            renderView();
            notify(`Tampilan beralih ke ${names[newRole]}`);
        }

        function setPage(pageId) {
            store.page = pageId;
            const sb = document.getElementById('app-sidebar');
            if (!sb.classList.contains('-translate-x-full') && window.innerWidth < 1024) {
                toggleSidebar();
            }
            renderNav();
            renderView();
        }

        function renderNav() {
            const nav = document.getElementById('nav-menu');
            const items = menusByRole[store.role];
            nav.innerHTML = items.map(m => {
                const isActive = store.page === m.id;
                return `
                    <button onclick="setPage('${m.id}')" class="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-[13.5px] font-semibold transition-all ${
                        isActive ? 'active-menu-pill text-white' : 'text-purple-200/80 hover:text-white hover:bg-white/10'
                    }">
                        <i data-lucide="${m.icon}" class="w-[18px] h-[18px] ${isActive ? 'text-white' : 'text-purple-300'}"></i>
                        <span>${m.label}</span>
                    </button>
                `;
            }).join('');
            lucide.createIcons();
        }

        function showModal(html) {
            const m = document.getElementById('app-modal');
            document.getElementById('app-modal-content').innerHTML = html;
            m.classList.remove('hidden');
            m.classList.add('flex');
            lucide.createIcons();
        }

        function hideModal() {
            const m = document.getElementById('app-modal');
            m.classList.add('hidden');
            m.classList.remove('flex');
        }

        function openLogoutModal() {
            showModal(`
                <div class="text-center py-2">
                    <div class="w-14 h-14 rounded-2xl bg-purple-100 text-sim-accent flex items-center justify-center mx-auto mb-3">
                        <i data-lucide="log-out" class="w-7 h-7"></i>
                    </div>
                    <h3 class="text-lg font-extrabold text-sim-textDark mb-1">Ganti Akun atau Keluar</h3>
                    <p class="text-xs text-sim-textMuted mb-5">Pilih peran lain untuk melihat tampilan dashboard sesuai referensi:</p>
                    <div class="grid grid-cols-3 gap-2.5 mb-4">
                        <button onclick="hideModal(); changeRole('admin')" class="p-3 rounded-xl border border-purple-200 hover:bg-purple-50 text-xs font-extrabold text-sim-textDark">Admin</button>
                        <button onclick="hideModal(); changeRole('pemilik')" class="p-3 rounded-xl border border-purple-200 hover:bg-purple-50 text-xs font-extrabold text-sim-textDark">Pemilik</button>
                        <button onclick="hideModal(); changeRole('penghuni')" class="p-3 rounded-xl border border-purple-200 hover:bg-purple-50 text-xs font-extrabold text-sim-textDark">Penghuni</button>
                    </div>
                    <button onclick="hideModal()" class="w-full py-2.5 rounded-xl bg-sim-accent text-white text-xs font-bold">Batal</button>
                </div>
            `);
        }

        let revChart = null;
        let donutChart = null;

        function renderView() {
            const body = document.getElementById('workspace-body');
            if (store.page === 'dashboard') {
                if (store.role === 'admin') renderAdminView(body);
                else if (store.role === 'pemilik') renderPemilikView(body);
                else renderPenghuniView(body);
            } else if (store.page === 'kamar') {
                renderKamarModule(body);
            } else if (store.page === 'penghuni') {
                renderPenghuniModule(body);
            } else if (store.page === 'pembayaran') {
                renderPembayaranModule(body);
            } else if (store.page === 'laporan') {
                renderLaporanModule(body);
            } else if (store.page === 'pengaturan') {
                renderPengaturanModule(body);
            }
            lucide.createIcons();
        }

        function renderAdminView(el) {
            const s = getSummary();
            el.innerHTML = `
                <div class="anim-enter space-y-5">
                    <div class="grid grid-cols-1 xl:grid-cols-12 gap-4">
                        <div class="xl:col-span-5 banner-purple rounded-[22px] p-6 sm:p-7 text-white relative overflow-hidden min-h-[195px] flex flex-col justify-center shadow-md">
                            <div class="relative z-10 max-w-[230px]">
                                <h2 class="text-2xl sm:text-[26px] font-extrabold leading-tight">Selamat datang, Admin!</h2>
                                <p class="text-purple-100 text-xs sm:text-[13.5px] mt-2 leading-relaxed">Kelola data kos dengan mudah dan efisien.</p>
                            </div>
                            <div class="mt-3 sm:mt-0 sm:absolute sm:-right-3 sm:bottom-0 flex justify-end">
                                ${svgBannerHouse()}
                            </div>
                        </div>

                        <div class="xl:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div onclick="setPage('kamar')" class="stat-lavender-card rounded-[22px] p-5 flex flex-col justify-between cursor-pointer hover:scale-[1.01] transition-transform relative overflow-hidden min-h-[180px]">
                                <div class="w-11 h-11 rounded-xl bg-purple-200/70 text-[#5C2D91] flex items-center justify-center">
                                    <svg class="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M20 9.557V3h-2v2H6V3H4v6.557C2.81 10.25 2 11.525 2 13v4a1 1 0 0 0 1 1h1v4h2v-4h12v4h2v-4h1a1 1 0 0 0 1-1v-4c0-1.475-.811-2.75-2-3.443zM18 7v2h-5V7h5zM6 7h5v2H6V7zm14 9H4v-3c0-1.103.897-2 2-2h12c1.103 0 2 .897 2 2v3z"/>
                                    </svg>
                                </div>
                                <div class="mt-5 relative z-10">
                                    <div class="text-sm font-bold text-sim-textDark">Total Kamar</div>
                                    <div class="text-3xl sm:text-[34px] font-extrabold text-sim-textDark leading-tight mt-0.5">${s.total}</div>
                                </div>
                                <svg class="absolute right-0 bottom-0 w-24 h-24 opacity-25 pointer-events-none" viewBox="0 0 100 100" fill="none">
                                    <circle cx="80" cy="80" r="45" fill="#A886F4"/>
                                </svg>
                            </div>

                            <div onclick="setPage('penghuni')" class="stat-lavender-card rounded-[22px] p-5 flex flex-col justify-between cursor-pointer hover:scale-[1.01] transition-transform relative overflow-hidden min-h-[180px]">
                                <div class="w-11 h-11 rounded-xl bg-emerald-100/80 text-[#2E6B50] flex items-center justify-center">
                                    <svg class="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                                    </svg>
                                </div>
                                <div class="mt-5 relative z-10">
                                    <div class="text-sm font-bold text-sim-textDark">Kamar Terisi</div>
                                    <div class="text-3xl sm:text-[34px] font-extrabold text-sim-textDark leading-tight mt-0.5">${s.terisi}</div>
                                </div>
                                <svg class="absolute right-0 bottom-0 w-28 h-24 opacity-35 pointer-events-none" viewBox="0 0 110 90" fill="none">
                                    <circle cx="88" cy="52" r="24" fill="#A886F4"/>
                                    <circle cx="65" cy="68" r="18" fill="#CDB5F5"/>
                                    <circle cx="102" cy="72" r="16" fill="#885AEF"/>
                                </svg>
                            </div>

                            <div onclick="setPage('kamar')" class="stat-lavender-card rounded-[22px] p-5 flex flex-col justify-between cursor-pointer hover:scale-[1.01] transition-transform relative overflow-hidden min-h-[180px]">
                                <div class="w-11 h-11 rounded-xl bg-amber-100/90 text-[#D97706] flex items-center justify-center">
                                    <svg class="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M19 19V5c0-1.1-.9-2-2-2H7c-1.1 0-2 .9-2 2v14H3v2h18v-2h-2zm-6-6h-2v-2h2v2z"/>
                                    </svg>
                                </div>
                                <div class="mt-5 relative z-10">
                                    <div class="text-sm font-bold text-sim-textDark">Kamar Kosong</div>
                                    <div class="text-3xl sm:text-[34px] font-extrabold text-sim-textDark leading-tight mt-0.5">${s.kosong}</div>
                                </div>
                                <svg class="absolute right-0 bottom-0 w-28 h-28 opacity-40 pointer-events-none" viewBox="0 0 110 110" fill="none">
                                    <circle cx="86" cy="58" r="26" fill="#885AEF"/>
                                    <rect x="84" y="68" width="4" height="42" fill="#5227A8"/>
                                    <circle cx="104" cy="76" r="18" fill="#7B3FE4"/>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                        <div class="lg:col-span-5 white-soft-card rounded-[22px] p-5 sm:p-6 flex flex-col justify-between">
                            <div class="flex items-center justify-between gap-2 mb-3">
                                <div class="flex items-center gap-2.5">
                                    <div class="w-8 h-8 rounded-lg bg-purple-100 text-sim-accent flex items-center justify-center">
                                        <i data-lucide="bar-chart-2" class="w-5 h-5"></i>
                                    </div>
                                    <h3 class="font-extrabold text-[16px] text-sim-textDark">Grafik Pendapatan</h3>
                                </div>
                                <select onchange="store.chartPeriod=this.value; drawRevenueChart()" class="text-xs font-bold text-sim-textDark bg-white border border-purple-200 rounded-xl px-3 py-1.5 shadow-2xs focus:outline-none cursor-pointer">
                                    <option value="6m" ${store.chartPeriod === '6m' ? 'selected' : ''}>6 Bulan Terakhir</option>
                                    <option value="1y" ${store.chartPeriod === '1y' ? 'selected' : ''}>1 Tahun Terakhir</option>
                                </select>
                            </div>
                            <div class="relative h-[205px] w-full">
                                <canvas id="rev-canvas"></canvas>
                            </div>
                        </div>

                        <div class="lg:col-span-4 white-soft-card rounded-[22px] p-5 sm:p-6">
                            <div class="flex items-center justify-between mb-4">
                                <div class="flex items-center gap-2">
                                    <i data-lucide="zap" class="w-5 h-5 text-sim-accent fill-sim-accent"></i>
                                    <h3 class="font-extrabold text-[16px] text-sim-textDark">Aktivitas Terbaru</h3>
                                </div>
                                <button onclick="setPage('pembayaran')" class="text-xs font-bold text-sim-accent hover:underline flex items-center gap-1">
                                    Kelola <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                                </button>
                            </div>
                            <div class="space-y-4">
                                ${store.adminActivities.slice(0, 3).map(act => `
                                    <div class="flex items-center gap-3.5 pb-3.5 border-b border-purple-100/80 last:border-none last:pb-0">
                                        <div class="w-10 h-10 rounded-full bg-[#7B3FE4] text-white flex items-center justify-center shrink-0 shadow-xs">
                                            <i data-lucide="${act.icon}" class="w-4 h-4"></i>
                                        </div>
                                        <div class="min-w-0">
                                            <p class="text-[13.5px] font-bold text-sim-textDark truncate">${act.title}</p>
                                            <p class="text-xs text-sim-textMuted mt-0.5">${act.sub}</p>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <div class="lg:col-span-3 white-soft-card rounded-[22px] p-5 sm:p-6">
                            <div class="flex items-center justify-between mb-4">
                                <div class="flex items-center gap-2">
                                    <i data-lucide="calendar-days" class="w-5 h-5 text-sim-accent"></i>
                                    <h3 class="font-extrabold text-[16px] text-sim-textDark">Pengingat</h3>
                                </div>
                                <button onclick="openReminderModal()" class="text-xs font-bold text-sim-accent hover:underline flex items-center gap-1">
                                    Lihat Semua <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                                </button>
                            </div>
                            <div class="space-y-3.5">
                                ${store.adminReminders.map(r => `
                                    <div class="flex items-center justify-between gap-2 pb-3 border-b border-purple-100/80 last:border-none last:pb-0">
                                        <div class="flex items-center gap-2.5 min-w-0">
                                            <div class="w-9 h-9 rounded-full ${r.variant === 'pink' ? 'bg-[#E15D79]' : 'bg-[#7B3FE4]'} text-white flex items-center justify-center shrink-0">
                                                <i data-lucide="${r.icon}" class="w-4 h-4"></i>
                                            </div>
                                            <div class="min-w-0">
                                                <p class="text-[13px] font-bold text-sim-textDark truncate">${r.title}</p>
                                                <p class="text-[11px] text-sim-textMuted truncate">${r.sub}</p>
                                            </div>
                                        </div>
                                        <span class="px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                                            r.variant === 'pink' ? 'bg-rose-100 text-rose-700' : 'bg-purple-100 text-sim-accent'
                                        }">${r.badge}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;
            drawRevenueChart();
        }

        function renderPemilikView(el) {
            const s = getSummary();
            el.innerHTML = `
                <div class="anim-enter space-y-5">
                    <div class="banner-purple rounded-[22px] p-5 sm:p-6 text-white shadow-md flex flex-col xl:flex-row xl:items-center justify-between gap-4 relative overflow-hidden">
                        <div class="relative z-10">
                            <h2 class="text-2xl sm:text-[26px] font-extrabold leading-tight">Selamat datang, Pemilik!</h2>
                            <p class="text-purple-100 text-xs sm:text-sm mt-1">Pantau perkembangan kos Anda.</p>
                        </div>

                        <div class="relative z-10 flex flex-wrap sm:flex-nowrap items-stretch gap-3">
                            <div class="bg-[#F4EFFA] text-sim-textDark rounded-2xl px-4 py-3 flex items-center gap-4 sm:gap-5 shadow-sm">
                                <div class="flex items-center gap-2.5">
                                    <div class="w-9 h-9 rounded-xl bg-purple-200/80 text-sim-accent flex items-center justify-center">
                                        <i data-lucide="bed-double" class="w-5 h-5"></i>
                                    </div>
                                    <div>
                                        <span class="text-[11px] font-bold text-sim-textMuted block">Total Kamar</span>
                                        <span class="text-xl font-extrabold text-sim-textDark leading-none">${s.total}</span>
                                    </div>
                                </div>
                                <div class="h-8 w-px bg-purple-200"></div>
                                <div class="text-center">
                                    <span class="text-[11px] font-bold text-emerald-700 block">Terisi</span>
                                    <span class="text-xl font-extrabold text-sim-textDark leading-none">${s.terisi}</span>
                                </div>
                                <div class="text-center">
                                    <span class="text-[11px] font-bold text-amber-600 block">Kosong</span>
                                    <span class="text-xl font-extrabold text-sim-textDark leading-none">${s.kosong}</span>
                                </div>
                            </div>

                            <div class="bg-[#4D248C]/90 border border-white/20 rounded-2xl px-5 py-3 flex flex-col items-center justify-center text-center min-w-[185px] shadow-sm">
                                <div class="w-7 h-7 rounded-full bg-white text-[#4D248C] font-extrabold text-xs flex items-center justify-center mb-1">$</div>
                                <span class="text-[11px] font-semibold text-purple-200">Total Pendapatan</span>
                                <span class="text-lg sm:text-xl font-extrabold text-white leading-tight">${formatRp(s.pendapatan)}</span>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                        <div class="lg:col-span-7 white-soft-card rounded-[22px] p-5 sm:p-6">
                            <div class="flex items-center justify-between gap-2 mb-3">
                                <div class="flex items-center gap-2">
                                    <i data-lucide="bar-chart-2" class="w-5 h-5 text-sim-accent"></i>
                                    <h3 class="font-extrabold text-[16px] text-sim-textDark">Grafik Pendapatan</h3>
                                </div>
                                <select onchange="store.chartPeriod=this.value; drawRevenueChart()" class="text-xs font-bold text-sim-textDark bg-white border border-purple-200 rounded-xl px-3 py-1.5 focus:outline-none">
                                    <option value="6m" ${store.chartPeriod === '6m' ? 'selected' : ''}>6 Bulan Terakhir</option>
                                    <option value="1y" ${store.chartPeriod === '1y' ? 'selected' : ''}>1 Tahun Terakhir</option>
                                </select>
                            </div>
                            <div class="relative h-[185px] w-full">
                                <canvas id="rev-canvas"></canvas>
                            </div>
                        </div>

                        <div class="lg:col-span-5 white-soft-card rounded-[22px] p-5 sm:p-6 flex flex-col justify-between">
                            <div class="flex items-center gap-2 mb-2">
                                <i data-lucide="zap" class="w-5 h-5 text-sim-accent fill-sim-accent"></i>
                                <h3 class="font-extrabold text-[16px] text-sim-textDark">Status Kamar</h3>
                            </div>
                            <div class="flex items-center justify-around gap-4 my-auto py-1">
                                <div class="relative w-36 h-36 sm:w-40 sm:h-40">
                                    <canvas id="donut-canvas"></canvas>
                                    <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <span class="text-2xl sm:text-3xl font-extrabold text-sim-textDark">${s.persen}%</span>
                                    </div>
                                </div>
                                <div class="space-y-3">
                                    <div class="flex items-center gap-2.5">
                                        <span class="w-3 h-3 rounded-full bg-[#7B3FE4]"></span>
                                        <span class="text-sm font-bold text-sim-textDark">Terisi</span>
                                    </div>
                                    <div class="flex items-center gap-2.5">
                                        <span class="w-3 h-3 rounded-full bg-[#CDB5F5]"></span>
                                        <span class="text-sm font-bold text-sim-textDark">Kosong</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                        <div class="lg:col-span-7 white-soft-card rounded-[22px] p-5 sm:p-6">
                            <div class="flex items-center justify-between mb-3">
                                <div class="flex items-center gap-2">
                                    <i data-lucide="users" class="w-5 h-5 text-sim-accent"></i>
                                    <h3 class="font-extrabold text-[16px] text-sim-textDark">Daftar Penyewa Terbaru</h3>
                                </div>
                                <button onclick="setPage('penghuni')" class="text-xs font-bold text-sim-accent hover:underline flex items-center gap-1">
                                    Lihat Semua <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                                </button>
                            </div>
                            <div class="overflow-x-auto">
                                <table class="w-full text-left border-collapse">
                                    <thead>
                                        <tr class="border-b border-purple-100 text-xs font-extrabold text-sim-textDark">
                                            <th class="py-2 px-2">No</th>
                                            <th class="py-2 px-2">Nama Penyewa</th>
                                            <th class="py-2 px-2">No. Kamar</th>
                                            <th class="py-2 px-2">Tanggal Masuk</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-purple-50 text-xs sm:text-[13px]">
                                        ${store.tenants.slice(0, 3).map((t, idx) => `
                                            <tr class="hover:bg-purple-50/60">
                                                <td class="py-2.5 px-2 font-bold text-sim-textDark">${idx + 1}</td>
                                                <td class="py-2.5 px-2 font-semibold text-sim-textDark">${t.nama}</td>
                                                <td class="py-2.5 px-2 font-bold text-sim-textDark">${t.kamar}</td>
                                                <td class="py-2.5 px-2 text-sim-textMuted">${t.tglMasuk}</td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div class="lg:col-span-5 white-soft-card rounded-[22px] p-5 sm:p-6">
                            <div class="flex items-center justify-between mb-3">
                                <div class="flex items-center gap-2">
                                    <i data-lucide="megaphone" class="w-5 h-5 text-sim-accent"></i>
                                    <h3 class="font-extrabold text-[16px] text-sim-textDark">Pengingat & Notifikasi</h3>
                                <button onclick="openReminderModal()" class="text-xs font-bold text-sim-accent hover:underline">Kelola</button>
                                </div>
                                <button onclick="setPage('laporan')" class="text-xs font-bold text-sim-accent hover:underline flex items-center gap-1">
                                    Lihat Semua <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                                </button>
                            </div>
                            <div class="space-y-3">
                                ${store.adminReminders.map(r => `
                                    <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-purple-100/80 last:border-none last:pb-0">
                                        <div class="flex items-center gap-3">
                                            <div class="w-9 h-9 rounded-full ${r.variant === 'pink' ? 'bg-[#E15D79]' : 'bg-[#7B3FE4]'} text-white flex items-center justify-center shrink-0">
                                                <i data-lucide="${r.icon}" class="w-4 h-4"></i>
                                            </div>
                                            <div>
                                                <p class="text-[13px] font-bold text-sim-textDark">${r.title}</p>
                                                <p class="text-[11px] text-sim-textMuted">${r.sub}</p>
                                            </div>
                                        </div>
                                        <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                            r.variant === 'pink' ? 'bg-rose-100 text-rose-700' : 'bg-purple-100 text-sim-accent'
                                        }">${r.badge}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;
            drawRevenueChart();
            drawDonutChart();
        }

        function renderPenghuniView(el) {
            const bill = store.tenantBill;
            const myHistory = store.payments;

            el.innerHTML = `
                <div class="anim-enter space-y-5">
                    <div class="banner-purple rounded-[22px] p-6 sm:p-7 text-white relative overflow-hidden min-h-[175px] flex flex-col justify-center shadow-md">
                        <div class="relative z-10 max-w-sm">
                            <h2 class="text-2xl sm:text-[26px] font-extrabold leading-tight">Selamat datang!</h2>
                            <p class="text-purple-100 text-xs sm:text-sm mt-2">Nikmati kenyamanan kos Anda.</p>
                        </div>
                        <div class="mt-3 sm:mt-0 sm:absolute sm:right-4 sm:bottom-0 flex justify-end">
                            ${svgBannerHouse()}
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
                        <div class="lg:col-span-8 space-y-4">
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div class="stat-lavender-card rounded-[22px] p-5 flex flex-col items-center text-center justify-between">
                                    <div class="flex items-center gap-3.5 my-2">
                                        <div class="w-12 h-12 rounded-2xl bg-purple-200/80 text-[#5C2D91] flex items-center justify-center">
                                            <svg class="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M20 9.557V3h-2v2H6V3H4v6.557C2.81 10.25 2 11.525 2 13v4a1 1 0 0 0 1 1h1v4h2v-4h12v4h2v-4h1a1 1 0 0 0 1-1v-4c0-1.475-.811-2.75-2-3.443zM18 7v2h-5V7h5zM6 7h5v2H6V7zm14 9H4v-3c0-1.103.897-2 2-2h12c1.103 0 2 .897 2 2v3z"/>
                                            </svg>
                                        </div>
                                        <div class="text-left">
                                            <span class="text-xs font-bold text-sim-textMuted block">Kamar Anda</span>
                                            <span class="text-2xl sm:text-[26px] font-extrabold text-sim-textDark leading-tight">-</span>
                                        </div>
                                    </div>
                                    <button onclick="openRoomInfo('01')" class="mt-3 w-44 py-2 rounded-xl bg-gradient-to-r from-[#7B3FE4] to-[#5C2D91] hover:opacity-95 text-white text-xs font-bold shadow-sm transition-all">
                                        Lihat Detail
                                    </button>
                                </div>

                                <div class="stat-lavender-card rounded-[22px] p-5 flex flex-col items-center text-center justify-between">
                                    <div class="flex items-center gap-3.5 my-2">
                                        <div class="w-12 h-12 rounded-2xl bg-purple-200/80 text-[#5C2D91] flex items-center justify-center">
                                            <i data-lucide="calendar-days" class="w-7 h-7"></i>
                                        </div>
                                        <div class="text-left">
                                            <span class="text-xs font-bold text-sim-textMuted block">Tagihan Bulan Ini</span>
                                            <span class="text-2xl sm:text-[26px] font-extrabold text-sim-textDark leading-tight">${formatRp(bill.nominal)}</span>
                                        </div>
                                    </div>
                                    ${bill.paid
                                        ? `<span class="mt-3 w-44 py-2 rounded-xl bg-emerald-100 text-emerald-700 text-xs font-extrabold inline-flex items-center justify-center gap-1.5"><i data-lucide="check-circle" class="w-4 h-4"></i> Sudah Dibayar</span>`
                                        : `<button onclick="openPayNowModal()" class="mt-3 w-44 py-2 rounded-xl bg-gradient-to-r from-[#7B3FE4] to-[#5C2D91] hover:opacity-95 text-white text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1.5">
                                            <i data-lucide="wallet" class="w-3.5 h-3.5"></i> Bayar Sekarang
                                           </button>`
                                    }
                                </div>
                            </div>

                            <div class="white-soft-card rounded-[22px] p-5">
                                <div class="flex items-center justify-between mb-3">
                                    <div class="flex items-center gap-2">
                                        <i data-lucide="receipt" class="w-4 h-4 text-sim-accent"></i>
                                        <h3 class="font-extrabold text-[15px] text-sim-textDark">Riwayat Pembayaran Terakhir</h3>
                                    </div>
                                    <button onclick="setPage('pembayaran')" class="text-xs font-bold text-sim-accent hover:underline flex items-center gap-1">
                                        Lihat Semua <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                                    </button>
                                </div>
                                <div class="space-y-2">
                                    ${myHistory.map(h => `
                                        <div class="flex items-center justify-between py-2.5 px-3 rounded-xl bg-purple-50/70">
                                            <span class="text-xs sm:text-sm font-bold text-sim-textDark">${h.tanggal}</span>
                                            <span class="text-xs sm:text-sm font-extrabold text-sim-textDark">${formatRp(h.nominal)}</span>
                                            <span class="px-4 py-1 rounded-full text-xs font-bold ${
                                                h.status === 'Lunas' ? 'bg-[#A7E3B5] text-[#1E5E32]' : 'bg-amber-100 text-amber-800'
                                            }">${h.status}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>

                            <div class="white-soft-card rounded-[22px] p-5">
                                <div class="flex items-center gap-2 mb-3">
                                    <i data-lucide="megaphone" class="w-4 h-4 text-sim-accent"></i>
                                    <h3 class="font-extrabold text-[15px] text-sim-textDark">Pengumuman</h3>
                                </div>
                                ${store.announcements.length === 0
                                    ? `<p class="text-center text-xs sm:text-sm font-medium text-sim-textMuted py-4">Tidak ada pengumuman saat ini.</p>`
                                    : `<div class="space-y-2">
                                            ${store.announcements.map(a => `
                                                <div class="p-3 rounded-xl bg-purple-50 border border-purple-100">
                                                    <div class="text-xs font-extrabold text-sim-accent">${a.judul}</div>
                                                    <div class="text-xs text-sim-textDark mt-0.5">${a.isi}</div>
                                                </div>
                                            `).join('')}
                                       </div>`
                                }
                            </div>
                            <div class="white-soft-card rounded-[22px] p-5 mt-4">
                                <div class="flex items-center justify-between mb-3">
                                    <h3 class="font-extrabold text-[15px] text-sim-textDark">Pengingat</h3>
                                    <button onclick="openReminderModal()" class="text-xs font-bold text-sim-accent hover:underline">Kelola</button>
                                </div>
                                <div class="space-y-2">
                                    ${store.adminReminders.map(r => `<div class="p-3 rounded-xl bg-purple-50 border border-purple-100"><div class="text-xs font-extrabold text-sim-textDark">${r.title}</div><div class="text-[11px] text-sim-textMuted mt-1">${r.sub}</div></div>`).join('') || '<p class="text-xs text-sim-textMuted">Belum ada pengingat.</p>'}
                                </div>
                            </div>
                        </div>

                        <div class="lg:col-span-4 flex justify-center lg:justify-end items-end">
                            ${svgClipboardCoins()}
                        </div>
                    </div>
                </div>
            `;
        }

        function drawRevenueChart() {
            const canvas = document.getElementById('rev-canvas');
            if (!canvas) return;
            if (revChart) revChart.destroy();

            const labels = store.chartPeriod === '6m'
                ? ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun']
                : ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'];

            const vals = store.chartPeriod === '6m'
                ? [1.5, 2.0, 2.4, 3.0, 3.5, 3.85]
                : [1.1, 1.3, 1.5, 1.4, 1.7, 1.9, 1.5, 2.0, 2.4, 3.0, 3.5, 3.85];

            const ctx = canvas.getContext('2d');
            const grad = ctx.createLinearGradient(0, 0, 0, 200);
            grad.addColorStop(0, 'rgba(123, 63, 228, 0.32)');
            grad.addColorStop(1, 'rgba(123, 63, 228, 0.02)');

            revChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels,
                    datasets: [{
                        data: vals,
                        borderColor: '#7B3FE4',
                        backgroundColor: grad,
                        borderWidth: 2.8,
                        pointBackgroundColor: '#7B3FE4',
                        pointBorderColor: '#7B3FE4',
                        pointRadius: 4.5,
                        pointHoverRadius: 6,
                        fill: true,
                        tension: 0.35
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: '#3B1A63',
                            cornerRadius: 10,
                            callbacks: { label: (c) => `Rp ${c.parsed.y.toFixed(2)} Juta` }
                        }
                    },
                    scales: {
                        y: {
                            min: 0,
                            max: 4,
                            ticks: {
                                stepSize: 1,
                                color: '#5C2D91',
                                font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' },
                                callback: v => v === 0 ? '0' : v + 'jt'
                            },
                            grid: { color: 'rgba(123, 63, 228, 0.08)' },
                            border: { display: false }
                        },
                        x: {
                            ticks: {
                                color: '#5C2D91',
                                font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' }
                            },
                            grid: { display: false },
                            border: { display: false }
                        }
                    }
                }
            });
        }

        function drawDonutChart() {
            const canvas = document.getElementById('donut-canvas');
            if (!canvas) return;
            if (donutChart) donutChart.destroy();
            const s = getSummary();

            donutChart = new Chart(canvas.getContext('2d'), {
                type: 'doughnut',
                data: {
                    labels: ['Terisi', 'Kosong'],
                    datasets: [{
                        data: [s.terisi, s.kosong],
                        backgroundColor: ['#7B3FE4', '#CDB5F5'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '72%',
                    plugins: { legend: { display: false } }
                }
            });
        }

        let filterStatusKamar = 'Semua';

        function renderKamarModule(el) {
            const list = filterStatusKamar === 'Semua' ? store.rooms : store.rooms.filter(r => r.status === filterStatusKamar);
            const isAdmin = store.role !== 'penghuni';

            el.innerHTML = `
                <div class="anim-enter space-y-5">
                    <div class="white-soft-card rounded-[22px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h2 class="text-xl font-extrabold text-sim-textDark">Data Kamar Kos</h2>
                            <p class="text-xs text-sim-textMuted">Monitoring 20 kamar, tarif sewa bulanan, fasilitas, dan status hunian.</p>
                        </div>
                        <div class="flex flex-wrap items-center gap-2">
                            <div class="bg-purple-100 p-1 rounded-xl flex gap-1">
                                ${['Semua', 'Terisi', 'Kosong'].map(st => `
                                    <button onclick="filterStatusKamar='${st}'; renderView()" class="px-3 py-1.5 rounded-lg text-xs font-bold ${
                                        filterStatusKamar === st ? 'bg-sim-accent text-white' : 'text-sim-textMuted'
                                    }">${st}</button>
                                `).join('')}
                            </div>
                            ${isAdmin ? `<button onclick="openAddRoomModal()" class="px-4 py-2 rounded-xl bg-sim-accent text-white text-xs font-bold flex items-center gap-1.5"><i data-lucide="plus" class="w-4 h-4"></i> Tambah Kamar</button>` : ''}
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        ${list.map(r => `
                            <div class="stat-lavender-card rounded-[20px] p-4 flex flex-col justify-between">
                                <div>
                                    <div class="flex items-center justify-between mb-2">
                                        <span class="font-extrabold text-base text-sim-textDark">Kamar ${r.no}</span>
                                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                            r.status === 'Terisi' ? 'bg-purple-200 text-sim-textDark' : 'bg-emerald-100 text-emerald-700'
                                        }">${r.status}</span>
                                    </div>
                                    <p class="text-xs text-sim-textMuted mb-1">${r.tipe} • ${r.lantai}</p>
                                    <p class="text-sm font-extrabold text-sim-accent mb-3">${formatRp(r.harga)}/bln</p>
                                    <div class="flex flex-wrap gap-1 mb-3">
                                        ${r.fasilitas.map(f => `<span class="px-2 py-0.5 rounded-md bg-white/80 text-[10px] font-bold text-sim-textDark">${f}</span>`).join('')}
                                    </div>
                                </div>
                                <div class="pt-2.5 border-t border-purple-200/60 flex items-center justify-between text-xs">
                                    <span class="font-semibold text-sim-textMuted truncate max-w-[130px]">${r.penghuni}</span>
                                    <button onclick="openRoomInfo('${r.no}')" class="px-2.5 py-1 rounded-lg bg-sim-accent text-white text-[11px] font-bold">Detail</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        function openRoomInfo(no) {
            const r = store.rooms.find(x => x.no === no);
            if (!r) return;
            showModal(`
                <div class="space-y-4">
                    <div class="flex items-center justify-between border-b border-purple-100 pb-3">
                        <h3 class="text-lg font-extrabold text-sim-textDark">Detail Kamar No. ${r.no}</h3>
                        <button onclick="hideModal()" class="p-1 rounded-lg hover:bg-purple-50"><i data-lucide="x" class="w-5 h-5"></i></button>
                    </div>
                    <div class="grid grid-cols-2 gap-3 bg-purple-50 p-3.5 rounded-2xl text-xs">
                        <div><span class="text-sim-textMuted block">Tipe & Lantai</span><strong class="text-sim-textDark">${r.tipe} (${r.lantai})</strong></div>
                        <div><span class="text-sim-textMuted block">Tarif Sewa</span><strong class="text-sim-accent">${formatRp(r.harga)} / bulan</strong></div>
                        <div><span class="text-sim-textMuted block">Status</span><strong class="text-sim-textDark">${r.status}</strong></div>
                        <div><span class="text-sim-textMuted block">Penghuni</span><strong class="text-sim-textDark">${r.penghuni}</strong></div>
                    </div>
                    <div>
                        <span class="text-xs font-bold text-sim-textDark block mb-1.5">Fasilitas Tersedia:</span>
                        <div class="flex flex-wrap gap-1.5">${r.fasilitas.map(f => `<span class="px-3 py-1 rounded-xl bg-purple-100 text-sim-accent text-xs font-bold">✓ ${f}</span>`).join('')}</div>
                    </div>
                    <div class="p-3 rounded-xl bg-indigo-50 text-xs text-indigo-900">
                        WiFi Kos: <strong>${store.kosProfile.wifi}</strong> | Password: <strong>${store.kosProfile.wifiPass}</strong>
                    </div>
                    <button onclick="hideModal()" class="w-full py-2.5 rounded-xl bg-sim-accent text-white text-xs font-bold">Tutup</button>
                </div>
            `);
        }

        function openAddRoomModal() {
            const nextNo = String(store.rooms.length + 1).padStart(2, '0');
            showModal(`
                <form onsubmit="handleAddRoom(event)" class="space-y-3.5">
                    <h3 class="text-lg font-extrabold text-sim-textDark">Tambah Kamar Baru</h3>
                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="text-xs font-bold block mb-1">No. Kamar</label>
                            <input id="nr-no" value="${nextNo}" required class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                        </div>
                        <div>
                            <label class="text-xs font-bold block mb-1">Harga / Bulan</label>
                            <input id="nr-harga" type="number" value="650000" required class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                        </div>
                    </div>
                    <div>
                        <label class="text-xs font-bold block mb-1">Tipe Kamar</label>
                        <input id="nr-tipe" value="Deluxe AC" required class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                    </div>
                    <div class="flex justify-end gap-2 pt-2">
                        <button type="button" onclick="hideModal()" class="px-4 py-2 rounded-xl border border-purple-200 text-xs font-bold">Batal</button>
                        <button type="submit" class="px-5 py-2 rounded-xl bg-sim-accent text-white text-xs font-bold">Simpan</button>
                    </div>
                </form>
            `);
        }

        function handleAddRoom(e) {
            e.preventDefault();
            const no = document.getElementById('nr-no').value.padStart(2, '0');
            const harga = Number(document.getElementById('nr-harga').value);
            const tipe = document.getElementById('nr-tipe').value;
            store.rooms.push({ no, lantai: 'Lantai 2', tipe, harga, fasilitas: ['AC', 'WiFi 5G', 'KM Dalam'], status: 'Kosong', penghuni: '-' });
            hideModal();
            renderView();
            notify(`Kamar ${no} berhasil ditambahkan`);
        }

        function renderPenghuniModule(el) {
            el.innerHTML = `
                <div class="anim-enter space-y-5">
                    <div class="white-soft-card rounded-[22px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h2 class="text-xl font-extrabold text-sim-textDark">Data Penghuni Kos</h2>
                            <p class="text-xs text-sim-textMuted">Kelola daftar penyewa aktif, tambah penyewa baru, atau proses check-out.</p>
                        </div>
                        <button onclick="openNewTenantModal()" class="px-4 py-2.5 rounded-xl bg-sim-accent text-white text-xs font-bold flex items-center gap-2">
                            <i data-lucide="user-plus" class="w-4 h-4"></i> Tambah Penyewa Baru
                        </button>
                    </div>

                    <div class="white-soft-card rounded-[22px] overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr class="bg-purple-100/70 text-xs font-extrabold text-sim-textDark uppercase">
                                        <th class="py-3 px-4">No</th>
                                        <th class="py-3 px-4">Nama Penyewa</th>
                                        <th class="py-3 px-4">No. Kamar</th>
                                        <th class="py-3 px-4">No. HP</th>
                                        <th class="py-3 px-4">Tanggal Masuk</th>
                                        <th class="py-3 px-4 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-purple-100">
                                    ${store.tenants.map((t, i) => `
                                        <tr class="hover:bg-purple-50/60">
                                            <td class="py-3 px-4 font-bold">${i + 1}</td>
                                            <td class="py-3 px-4 font-bold text-sim-textDark">${t.nama}</td>
                                            <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-lg bg-purple-100 text-sim-accent font-bold text-xs">${t.kamar}</span></td>
                                            <td class="py-3 px-4 text-sim-textMuted">${t.hp}</td>
                                            <td class="py-3 px-4 text-sim-textMuted">${t.tglMasuk}</td>
                                            <td class="py-3 px-4 text-right">
                                                <button onclick="checkoutTenant('${t.id}')" class="px-3 py-1 rounded-lg bg-rose-100 text-rose-700 text-xs font-bold hover:bg-rose-200">Check-Out</button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        }

        function openNewTenantModal() {
            const emptyRooms = store.rooms.filter(r => r.status === 'Kosong');
            if (!emptyRooms.length) { notify('Semua kamar penuh!', false); return; }
            showModal(`
                <form onsubmit="saveNewTenant(event)" class="space-y-3.5">
                    <h3 class="text-lg font-extrabold text-sim-textDark">Tambah Penyewa Baru</h3>
                    <div>
                        <label class="text-xs font-bold block mb-1">Nama Penyewa</label>
                        <input id="nt-nama" required placeholder="Nama lengkap..." class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="text-xs font-bold block mb-1">Pilih Kamar Kosong</label>
                            <select id="nt-kamar" class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                                ${emptyRooms.map(r => `<option value="${r.no}">Kamar ${r.no} (${formatRp(r.harga)})</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label class="text-xs font-bold block mb-1">No. HP</label>
                            <input id="nt-hp" required placeholder="0812-xxxx-xxxx" class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                        </div>
                    </div>
                    <div class="flex justify-end gap-2 pt-2">
                        <button type="button" onclick="hideModal()" class="px-4 py-2 rounded-xl border border-purple-200 text-xs font-bold">Batal</button>
                        <button type="submit" class="px-5 py-2 rounded-xl bg-sim-accent text-white text-xs font-bold">Simpan</button>
                    </div>
                </form>
            `);
        }

        function saveNewTenant(e) {
            e.preventDefault();
            const nama = document.getElementById('nt-nama').value.trim();
            const kamar = document.getElementById('nt-kamar').value;
            const hp = document.getElementById('nt-hp').value.trim();
            store.tenants.unshift({ id: 'P' + Date.now(), nama, kamar, tglMasuk: '06/12/2026', hp, status: 'Aktif' });
            const rm = store.rooms.find(r => r.no === kamar);
            if (rm) { rm.status = 'Terisi'; rm.penghuni = nama; }
            store.adminActivities.unshift({ title: `Penyewa baru: ${nama}`, sub: '06 Des 2026', icon: 'user' });
            hideModal();
            renderView();
            notify(`${nama} ditempatkan di Kamar ${kamar}`);
        }

        function checkoutTenant(id) {
            const idx = store.tenants.findIndex(t => t.id === id);
            if (idx === -1) return;
            const t = store.tenants[idx];
            const rm = store.rooms.find(r => r.no === t.kamar);
            if (rm) { rm.status = 'Kosong'; rm.penghuni = '-'; }
            store.tenants.splice(idx, 1);
            renderView();
            notify(`Check-out ${t.nama} selesai`);
        }

        function renderPembayaranModule(el) {
            const isPenghuni = store.role === 'penghuni';
            const list = store.payments;
            el.innerHTML = `
                <div class="anim-enter space-y-5">
                    <div class="white-soft-card rounded-[22px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h2 class="text-xl font-extrabold text-sim-textDark">${isPenghuni ? 'Riwayat Pembayaran Anda' : 'Data Pembayaran Kos'}</h2>
                            <p class="text-xs text-sim-textMuted">Pantau status pelunasan tagihan sewa kamar bulanan.</p>
                        </div>
                        ${isPenghuni
                            ? (!store.tenantBill.paid ? `<button onclick="openPayNowModal()" class="px-4 py-2.5 rounded-xl bg-sim-accent text-white text-xs font-bold">Bayar Tagihan</button>` : '')
                            : `<button onclick="openAddPaymentModal()" class="px-4 py-2.5 rounded-xl bg-sim-accent text-white text-xs font-bold">+ Catat Pembayaran</button>`
                        }
                    </div>

                    <div class="white-soft-card rounded-[22px] overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr class="bg-purple-100/70 text-xs font-extrabold text-sim-textDark uppercase">
                                        <th class="py-3 px-4">ID</th>
                                        <th class="py-3 px-4">Kamar & Penyewa</th>
                                        <th class="py-3 px-4">Tanggal</th>
                                        <th class="py-3 px-4">Nominal</th>
                                        <th class="py-3 px-4">Status</th>
                                        <th class="py-3 px-4 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-purple-100">
                                    ${list.map(p => `
                                        <tr class="hover:bg-purple-50/60">
                                            <td class="py-3 px-4 font-bold text-sim-accent text-xs">${p.id}</td>
                                            <td class="py-3 px-4"><strong>${p.penyewa}</strong> <span class="text-xs text-sim-textMuted">(Kamar ${p.kamar})</span></td>
                                            <td class="py-3 px-4 text-sim-textMuted">${p.tanggal}</td>
                                            <td class="py-3 px-4 font-extrabold">${formatRp(p.nominal)}</td>
                                            <td class="py-3 px-4">
                                                <span class="px-3 py-1 rounded-full text-xs font-bold ${
                                                    p.status === 'Lunas' ? 'bg-[#A7E3B5] text-[#1E5E32]' : 'bg-rose-100 text-rose-700'
                                                }">${p.status}</span>
                                            </td>
                                            <td class="py-3 px-4 text-right">
                                                ${(!isPenghuni && p.status !== 'Lunas')
                                                    ? `<button onclick="markPaid('${p.id}')" class="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold">Konfirmasi Lunas</button>`
                                                    : `<span class="text-xs font-bold text-sim-textMuted">${p.metode}</span>`
                                                }
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        }

        function markPaid(id) {
            const p = store.payments.find(x => x.id === id);
            if (!p) return;
            p.status = 'Lunas';
            p.metode = 'Transfer Bank';
            store.adminActivities.unshift({ title: `Pembayaran kamar ${p.kamar} diterima`, sub: `Hari ini • ${formatRp(p.nominal)}`, icon: 'wallet' });
            renderView();
            notify(`Pembayaran kamar ${p.kamar} dikonfirmasi Lunas`);
        }

        function openAddPaymentModal() {
            showModal(`
                <form onsubmit="savePayment(event)" class="space-y-3.5">
                    <h3 class="text-lg font-extrabold text-sim-textDark">Catat Pembayaran Baru</h3>
                    <div>
                        <label class="text-xs font-bold block mb-1">Pilih Penyewa</label>
                        <select id="ap-tenant" class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                            ${store.tenants.map(t => `<option value="${t.kamar}|${t.nama}">Kamar ${t.kamar} - ${t.nama}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="text-xs font-bold block mb-1">Nominal (Rp)</label>
                        <input id="ap-nom" type="number" value="500000" required class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                    </div>
                    <div class="flex justify-end gap-2 pt-2">
                        <button type="button" onclick="hideModal()" class="px-4 py-2 rounded-xl border border-purple-200 text-xs font-bold">Batal</button>
                        <button type="submit" class="px-5 py-2 rounded-xl bg-sim-accent text-white text-xs font-bold">Simpan</button>
                    </div>
                </form>
            `);
        }

        function savePayment(e) {
            e.preventDefault();
            const [kamar, penyewa] = document.getElementById('ap-tenant').value.split('|');
            const nominal = Number(document.getElementById('ap-nom').value);
            store.payments.unshift({ id: 'INV-00' + (store.payments.length + 1), kamar, penyewa, tanggal: '06 Des 2026', nominal, status: 'Lunas', metode: 'Transfer Bank' });
            store.adminActivities.unshift({ title: `Pembayaran kamar ${kamar} diterima`, sub: `06 Des 2026 • ${formatRp(nominal)}`, icon: 'wallet' });
            hideModal();
            renderView();
            notify(`Pembayaran ${penyewa} tercatat`);
        }

        function openPayNowModal() {
            showModal(`
                <form onsubmit="submitTenantPay(event)" class="space-y-4">
                    <h3 class="text-lg font-extrabold text-sim-textDark">Bayar Tagihan Sewa Kamar</h3>
                    <div class="p-3.5 rounded-2xl bg-purple-50 border border-purple-100 text-xs space-y-1">
                        <div class="flex justify-between"><span>Penghuni</span><strong>Data penghuni belum diisi</strong></div>
                        <div class="flex justify-between"><span>Total Tagihan</span><strong class="text-sim-accent text-sm">${formatRp(store.tenantBill.nominal)}</strong></div>
                    </div>
                    <div class="p-3 rounded-xl bg-indigo-50 text-xs text-indigo-900">
                        Transfer ke: <strong>${store.kosProfile.rekening}</strong>
                    </div>
                    <div>
                        <label class="text-xs font-bold block mb-1">Metode Pembayaran</label>
                        <select class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                            <option>Transfer Bank BSI</option>
                            <option>QRIS SIM KOS</option>
                        </select>
                    </div>
                    <div class="flex justify-end gap-2">
                        <button type="button" onclick="hideModal()" class="px-4 py-2 rounded-xl border border-purple-200 text-xs font-bold">Batal</button>
                        <button type="submit" class="px-5 py-2 rounded-xl bg-sim-accent text-white text-xs font-bold">Konfirmasi Pembayaran</button>
                    </div>
                </form>
            `);
        }

        function submitTenantPay(e) {
            e.preventDefault();
            store.tenantBill.paid = true;
            store.payments.unshift({ id: 'INV-' + String(store.payments.length + 1).padStart(3, '0'), kamar: '-', penyewa: '-', tanggal: new Date().toLocaleDateString('id-ID'), nominal: store.tenantBill.nominal, status: 'Lunas', metode: 'Transfer Bank' });
            hideModal();
            renderView();
            notify('Pembayaran tagihan berhasil dikonfirmasi!');
        }

        function renderLaporanModule(el) {
            const s = getSummary();
            el.innerHTML = `
                <div class="anim-enter space-y-5">
                    <div class="white-soft-card rounded-[22px] p-5 flex items-center justify-between">
                        <div>
                            <h2 class="text-xl font-extrabold text-sim-textDark">Laporan Keuangan & Hunian</h2>
                            <p class="text-xs text-sim-textMuted">Ringkasan pemasukan kos dan tingkat hunian kamar.</p>
                        </div>
                        <button onclick="window.print()" class="px-4 py-2 rounded-xl bg-sim-accent text-white text-xs font-bold flex items-center gap-1.5">
                            <i data-lucide="printer" class="w-4 h-4"></i> Cetak Laporan
                        </button>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div class="stat-lavender-card rounded-[20px] p-5">
                            <span class="text-xs font-bold text-sim-textMuted">Total Pendapatan Lunas</span>
                            <div class="text-2xl font-extrabold text-sim-accent mt-1">${formatRp(s.pendapatan)}</div>
                        </div>
                        <div class="stat-lavender-card rounded-[20px] p-5">
                            <span class="text-xs font-bold text-sim-textMuted">Okupansi Kamar</span>
                            <div class="text-2xl font-extrabold text-sim-textDark mt-1">${s.persen}% (${s.terisi}/${s.total})</div>
                        </div>
                        <div class="stat-lavender-card rounded-[20px] p-5">
                            <span class="text-xs font-bold text-sim-textMuted">Kamar Tersedia</span>
                            <div class="text-2xl font-extrabold text-sim-textDark mt-1">${s.kosong} Kamar</div>
                        </div>
                    </div>
                </div>
            `;
        }

        function renderPengaturanModule(el) {
            el.innerHTML = `
                <div class="anim-enter grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div class="white-soft-card rounded-[22px] p-5">
                        <h3 class="text-lg font-extrabold text-sim-textDark mb-3">Profil & Informasi Kos</h3>
                        <form onsubmit="event.preventDefault(); store.kosProfile.nama=document.getElementById('sp-nama').value; store.kosProfile.rekening=document.getElementById('sp-rek').value; notify('Profil kos disimpan');" class="space-y-3">
                            <div>
                                <label class="text-xs font-bold block mb-1">Nama Kos</label>
                                <input id="sp-nama" value="${store.kosProfile.nama}" class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                            </div>
                            <div>
                                <label class="text-xs font-bold block mb-1">Rekening Pembayaran</label>
                                <input id="sp-rek" value="${store.kosProfile.rekening}" class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                            </div>
                            <button type="submit" class="px-4 py-2 rounded-xl bg-sim-accent text-white text-xs font-bold">Simpan Perubahan</button>
                        </form>
                    </div>
                    <div class="white-soft-card rounded-[22px] p-5">
                        <h3 class="text-lg font-extrabold text-sim-textDark mb-1">Kirim Pengumuman ke Penghuni</h3>
                        <p class="text-xs text-sim-textMuted mb-3">Akan langsung tampil pada bagian Pengumuman di dashboard Penghuni.</p>
                        <form onsubmit="event.preventDefault(); store.announcements.unshift({judul:document.getElementById('ann-j').value, isi:document.getElementById('ann-i').value}); renderView(); notify('Pengumuman diterbitkan');" class="space-y-3">
                            <input id="ann-j" required placeholder="Judul Pengumuman..." class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                            <textarea id="ann-i" required rows="2" placeholder="Isi pesan pengumuman..." class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm"></textarea>
                            <button type="submit" class="px-4 py-2 rounded-xl bg-sim-accent text-white text-xs font-bold">Terbitkan Pengumuman</button>
                        </form>
                    </div>
                </div>
            `;
        }

        function openReminderModal() {
            const rows = store.adminReminders.map((r, i) => `
                <div class="p-3 rounded-xl border border-purple-100 flex items-center justify-between gap-3">
                    <div class="min-w-0">
                        <p class="text-sm font-extrabold text-sim-textDark">${r.title}</p>
                        <p class="text-xs text-sim-textMuted">${r.sub}</p>
                    </div>
                    <div class="flex gap-1 shrink-0">
                        <button onclick="openReminderForm(${i})" class="px-2.5 py-1.5 rounded-lg bg-purple-100 text-sim-accent text-xs font-bold">Edit</button>
                        <button onclick="deleteReminder(${i})" class="px-2.5 py-1.5 rounded-lg bg-rose-100 text-rose-600 text-xs font-bold">Hapus</button>
                    </div>
                </div>`).join('');
            showModal(`
                <div class="space-y-4">
                    <div class="flex items-center justify-between">
                        <div><h3 class="text-lg font-extrabold text-sim-textDark">Kelola Pengingat</h3>
                        <p class="text-xs text-sim-textMuted">Admin dan penghuni dapat menambah, mengubah, atau menghapus pengingat.</p></div>
                        <button onclick="hideModal()" class="text-sim-textMuted text-xl">×</button>
                    </div>
                    <div class="space-y-2 max-h-72 overflow-y-auto">${rows || '<p class="text-sm text-sim-textMuted text-center py-5">Belum ada pengingat.</p>'}</div>
                    <button onclick="openReminderForm()" class="w-full py-2.5 rounded-xl bg-sim-accent text-white text-xs font-bold">+ Tambah Pengingat</button>
                </div>`);
        }

        function openReminderForm(index = null) {
            const item = index === null ? {title:'', sub:'', badge:''} : store.adminReminders[index];
            showModal(`
                <form onsubmit="event.preventDefault(); saveReminder(${index === null ? 'null' : index});" class="space-y-3">
                    <h3 class="text-lg font-extrabold text-sim-textDark">${index === null ? 'Tambah Pengingat' : 'Edit Pengingat'}</h3>
                    <label class="block text-xs font-bold text-sim-textDark">Judul Pengingat</label>
                    <input id="rm-t" required value="${item.title}" placeholder="Contoh: Pembayaran kamar 01" class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                    <label class="block text-xs font-bold text-sim-textDark">Keterangan / Tanggal</label>
                    <input id="rm-s" required value="${item.sub}" placeholder="Contoh: Jatuh tempo 10 Desember 2026" class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                    <label class="block text-xs font-bold text-sim-textDark">Label Tanggal</label>
                    <input id="rm-b" required value="${item.badge}" placeholder="Contoh: 10 Des" class="w-full px-3 py-2 rounded-xl border border-purple-200 text-sm">
                    <div class="flex justify-end gap-2 pt-2">
                        <button type="button" onclick="openReminderModal()" class="px-4 py-2 rounded-xl border border-purple-200 text-xs font-bold">Kembali</button>
                        <button type="submit" class="px-5 py-2 rounded-xl bg-sim-accent text-white text-xs font-bold">Simpan</button>
                    </div>
                </form>`);
        }

        function saveReminder(index) {
            const item = {
                title: document.getElementById('rm-t').value.trim(),
                sub: document.getElementById('rm-s').value.trim(),
                badge: document.getElementById('rm-b').value.trim(),
                variant: 'purple',
                icon: 'calendar'
            };
            if (index === null) store.adminReminders.push(item);
            else store.adminReminders[index] = item;
            hideModal();
            renderView();
            notify(index === null ? 'Pengingat ditambahkan' : 'Pengingat diperbarui');
        }

        function deleteReminder(index) {
            if (!confirm('Hapus pengingat ini?')) return;
            store.adminReminders.splice(index, 1);
            openReminderModal();
            renderView();
            notify('Pengingat dihapus');
        }

        function showAuthMessage(id, message, success = false) {
            const el = document.getElementById(id);
            el.textContent = message;
            el.className = `text-xs font-semibold rounded-lg p-3 ${success ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`;
        }

        function switchAuth(mode) {
            const isRegister = mode === 'register';
            document.getElementById('login-form').classList.toggle('hidden', isRegister);
            document.getElementById('register-form').classList.toggle('hidden', !isRegister);
            document.getElementById('tab-login').className = isRegister
                ? 'py-3 rounded-lg text-sm font-bold text-[#8A78A0]'
                : 'py-3 rounded-lg text-sm font-extrabold bg-white text-[#5C2D91] shadow-sm';
            document.getElementById('tab-register').className = isRegister
                ? 'py-3 rounded-lg text-sm font-extrabold bg-white text-[#5C2D91] shadow-sm'
                : 'py-3 rounded-lg text-sm font-bold text-[#8A78A0]';
            document.getElementById('login-message').classList.add('hidden');
            document.getElementById('register-message').classList.add('hidden');
        }

        function togglePassword(inputId, button) {
            const input = document.getElementById(inputId);
            const visible = input.type === 'password';
            input.type = visible ? 'text' : 'password';
            button.innerHTML = `<i data-lucide="${visible ? 'eye-off' : 'eye'}" class="w-5 h-5"></i>`;
            lucide.createIcons();
        }

        function getDemoAccounts() {
            // Akun bawaan ini tertanam di file sehingga dapat dipakai dari perangkat mana pun.
            // Untuk sistem produksi, autentikasi lintas perangkat memerlukan backend/database.
            const sharedAccounts = [
                { name: 'Administrator SIM KOS', email: 'admin@simkos.demo', role: 'admin', password: 'Admin123' },
                { name: 'Pemilik Kos', email: 'pemilik@simkos.demo', role: 'pemilik', password: 'Pemilik123' },
                { name: 'Penghuni Kos', email: 'penghuni@simkos.demo', role: 'penghuni', password: 'Penghuni123' }
            ];
            try {
                const localAccounts = JSON.parse(localStorage.getItem('simkos_accounts') || '[]');
                return [...sharedAccounts, ...localAccounts.filter(a =>
                    !sharedAccounts.some(shared => shared.email === a.email)
                )];
            } catch (e) {
                return sharedAccounts;
            }
        }

        function handleRegister(event) {
            event.preventDefault();
            const name = document.getElementById('register-name').value.trim();
            const email = document.getElementById('register-email').value.trim().toLowerCase();
            const role = document.getElementById('register-role').value;
            const password = document.getElementById('register-password').value;
            const confirm = document.getElementById('register-confirm').value;

            if (password !== confirm) {
                showAuthMessage('register-message', 'Kata sandi dan ulangi kata sandi belum sama.');
                return;
            }
            const accounts = getDemoAccounts();
            if (accounts.some(a => a.email === email)) {
                showAuthMessage('register-message', 'Email ini sudah terdaftar. Silakan masuk menggunakan akun tersebut.');
                return;
            }
            accounts.push({ name, email, role, password });
            try {
                localStorage.setItem('simkos_accounts', JSON.stringify(accounts));
            } catch (e) {
                showAuthMessage('register-message', 'Akun tidak dapat disimpan di browser ini. Coba gunakan browser biasa.');
                return;
            }
            document.getElementById('login-email').value = email;
            document.getElementById('login-password').value = '';
            document.getElementById('login-role').value = role;
            document.getElementById('register-form').querySelector('form').reset();
            switchAuth('login');
            showAuthMessage('login-message', 'Akun berhasil dibuat. Silakan masuk dengan email dan kata sandi tadi.', true);
        }

        function handleLogin(event) {
            event.preventDefault();
            const email = document.getElementById('login-email').value.trim().toLowerCase();
            const password = document.getElementById('login-password').value;
            const selectedRole = document.getElementById('login-role').value;
            const account = getDemoAccounts().find(a => a.email === email && a.password === password);

            if (!account) {
                showAuthMessage('login-message', 'Email atau kata sandi salah, atau akun belum dibuat. Pilih Buat Akun terlebih dahulu.');
                return;
            }
            if (account.role !== selectedRole) {
                const roleLabels = { admin: 'Admin', pemilik: 'Pemilik Kos', penghuni: 'Penghuni Kos' };
                showAuthMessage('login-message', `Akun ini terdaftar sebagai ${roleLabels[account.role] || account.role}. Pilih jenis akses yang sesuai.`);
                return;
            }
            enterApp(account);
        }

        function showLogin() {
            document.getElementById('login-screen').classList.remove('hidden');
            document.getElementById('app-shell').classList.add('hidden');
            switchAuth('login');
            hideModal();
        }

        function enterApp(account) {
            const role = account.role;
            store.role = role;
            store.page = 'dashboard';
            const names = {admin:'Admin', pemilik:'Pemilik', penghuni:'Penghuni'};
            document.getElementById('header-role-text').textContent = account.name || names[role];
            ['admin','pemilik','penghuni'].forEach(r =>
                document.getElementById('check-' + r).classList.toggle('hidden', r !== role)
            );
            document.getElementById('login-screen').classList.add('hidden');
            document.getElementById('app-shell').classList.remove('hidden');
            renderNav();
            renderView();
            renderNotifList();
        }

        window.addEventListener('DOMContentLoaded', () => {
            lucide.createIcons();
            // Tampilkan logo pembuka sebentar sebelum halaman masuk/daftar.
            window.setTimeout(() => {
                const splash = document.getElementById('splash-screen');
                if (splash) splash.classList.add('splash-hide');
            }, 2200);
        });


// Navigasi antarhalaman HTML berdasarkan peran.
const ROLE_PAGES = { admin: 'admin.html', pemilik: 'pemilik.html', penghuni: 'penghuni.html' };
const originalEnterApp = enterApp;
enterApp = function(account) {
    if (!document.body.dataset.role) {
        localStorage.setItem('simkos_current_account', JSON.stringify(account));
        window.location.href = ROLE_PAGES[account.role] || 'index.html';
        return;
    }
    originalEnterApp(account);
};
const originalShowLogin = showLogin;
showLogin = function() {
    if (document.body.dataset.role) {
        window.location.href = 'index.html';
        return;
    }
    originalShowLogin();
};
window.addEventListener('DOMContentLoaded', () => {
    const pageRole = document.body.dataset.role;
    if (pageRole) {
        try {
            const account = JSON.parse(localStorage.getItem('simkos_current_account') || 'null');
            if (account && account.role === pageRole) {
                originalEnterApp(account);
            } else {
                window.location.href = 'index.html';
            }
        } catch (e) {
            window.location.href = 'index.html';
        }
    }
});

