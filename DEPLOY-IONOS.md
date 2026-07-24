# Impect.org — IONOS VPS Cheatsheet (AlmaLinux 9)

## Nima tanlandi
- Hosting: **IONOS VPS** (Webhosting Plus emas)
- OS: **AlmaLinux 9**
- Stack: **Node.js + Yarn + PM2 + Nginx + Certbot**
- App path: `/var/www/impect-org`

---

# 1) VPS ochish

1. IONOS’da **VPS S+** tanlang
2. OS: **AlmaLinux 9**
3. Root parol / SSH access saqlang
4. VPS IP’ni yozib qo‘ying

SSH:

```bash
ssh root@VPS_IP
```

---

# 2) Asosiy paketlar

> AlmaLinux’da `apt` yo‘q → `dnf` ishlatiladi.

```bash
dnf update -y
dnf install -y curl git nginx firewalld nano bind-utils
```

### Xato: `apt: command not found`
Sabab: Ubuntu emas, AlmaLinux.  
Yechim: `apt` o‘rniga `dnf`.

### Xato: `nano: command not found`
```bash
dnf install -y nano
```

Yoki:

```bash
cat > /path/file <<'EOF'
matn
EOF
```

---

# 3) Node.js + Yarn + PM2

```bash
dnf module reset nodejs -y
dnf module enable nodejs:20 -y
dnf install -y nodejs
npm install -g yarn pm2
node -v
yarn -v
```

Agar `nodejs:20` topilmasa:

```bash
curl -fsSL https://rpm.nodesource.com/setup_20.x | bash -
dnf install -y nodejs
npm install -g yarn pm2
```

---

# 4) Loyihani yuklash

```bash
mkdir -p /var/www
cd /var/www
git clone https://github.com/USER/impect-org.git
cd impect-org
```

Git yo‘q bo‘lsa: SFTP orqali `/var/www/impect-org` ga yuklang.

---

# 5) `.env` yaratish

```bash
nano /var/www/impect-org/.env
```

```env
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=kuchli-parol
SESSION_SECRET=uzun-tasodifiy-string-32plus
```

Yoki:

```bash
cat > /var/www/impect-org/.env <<'EOF'
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=kuchli-parol
SESSION_SECRET=uzun-tasodifiy-string-32plus
EOF
```

---

# 6) Build

```bash
cd /var/www/impect-org
yarn install
yarn build
```

> Bu loyihada `yarn generate` ishlatilmaydi.  
> Sabab: admin API/login bor → Node server kerak.  
> To‘g‘ri buyruq: `yarn build`

---

# 7) PM2 bilan ishga tushirish

```bash
cd /var/www/impect-org
HOST=0.0.0.0 PORT=3000 pm2 start .output/server/index.mjs --name impect
pm2 save
pm2 startup
```

`pm2 startup` bergan buyruqni ham ishga tushiring.

Tekshiruv:

```bash
pm2 status
curl -I http://127.0.0.1:3000
```

`200 OK` bo‘lishi kerak.

### Xato: `Connection refused` (3000)
App o‘chgan yoki restart paytida.

```bash
pm2 status
pm2 logs impect --lines 50
cd /var/www/impect-org
pm2 delete impect
HOST=0.0.0.0 PORT=3000 pm2 start .output/server/index.mjs --name impect
pm2 save
```

---

# 8) Nginx sozlash

```bash
nano /etc/nginx/conf.d/impect.org.conf
```

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name impect.org www.impect.org;

    client_max_body_size 25M;

    # Runtime uploads (admin orqali yuklangan rasmlar)
    location ^~ /uploads/ {
        root /var/www/impect-org;
        try_files $uri @app_proxy;
        access_log off;
        expires 30d;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    location @app_proxy {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
nginx -t
systemctl enable --now nginx
systemctl restart nginx
```

---

# 9) Firewall

```bash
systemctl enable --now firewalld
firewall-cmd --permanent --add-service=ssh
firewall-cmd --permanent --add-service=http
firewall-cmd --permanent --add-service=https
firewall-cmd --reload
firewall-cmd --list-all
```

`services` ichida: `ssh http https` bo‘lishi kerak.

---

# 10) DNS (juda muhim)

IONOS DNS’da:

### O‘zgartiring
- **A** `@` → VPS IPv4
- **A** `www` → VPS IPv4

VPS IP:

```bash
curl -4 ifconfig.me
```

### O‘chiring
- **AAAA** `@` (eski Webhosting IPv6)
- **AAAA** `www` (eski Webhosting IPv6)

### Tegmang
- MX, SPF, DKIM, DMARC

Tekshiruv:

```bash
dig +short A impect.org
dig +short AAAA impect.org
dig +short A www.impect.org
dig +short AAAA www.impect.org
```

### Xato: `dig: command not found`
```bash
dnf install -y bind-utils
```

### Xato: Certbot `unauthorized` / IPv6 `2001:8d8:...`
Sabab: domen hali Webhosting’ga qaragan.  
Yechim: A → VPS IP, AAAA’ni o‘chirish, 5–15 daqiqa kutish.

---

# 11) SSL (HTTPS)

EPEL kerak (AlmaLinux’da certbot default yo‘q):

```bash
dnf install -y epel-release
dnf clean all
dnf makecache
dnf install -y certbot python3-certbot-nginx
```

Agar topilmasa:

```bash
dnf install -y https://dl.fedoraproject.org/pub/epel/epel-release-latest-9.noarch.rpm
dnf install -y certbot python3-certbot-nginx
```

SSL olish:

```bash
certbot --nginx -d impect.org -d www.impect.org
```

### Xato: `No match for argument: certbot`
EPEL o‘rnatilmagan. Yuqoridagi EPEL qadamini qiling.

### Xato: `ERR_SSL_PROTOCOL_ERROR`
Odatda DNS/AAAA yoki 443 ochiq emasligi. Tekshiring:

```bash
ss -tlnp | grep -E ':80|:443|:3000'
firewall-cmd --list-all
dig +short AAAA impect.org
```

---

# 12) SELinux (502 ning asosiy sababi)

AlmaLinux’da Nginx → Node uchun ruxsat kerak:

```bash
getsebool httpd_can_network_connect
setsebool -P httpd_can_network_connect 1
systemctl stop nginx
systemctl start nginx
pm2 restart impect
curl -Ik https://impect.org
```

### Xato: `502 Bad Gateway`
Log’da shunaqa bo‘lsa:

`connect() to 127.0.0.1:3000 failed (13: Permission denied)`

→ SELinux. Yuqoridagi `setsebool` majburiy.

Tekshiruv:

```bash
getsebool httpd_can_network_connect
# on bo‘lishi kerak

tail -n 20 /var/log/nginx/error.log
```

Vaqtinchalik diagnostika:

```bash
setenforce 0
systemctl restart nginx
curl -Ik https://impect.org
```

Ishlasa — SELinux edi. Keyin:

```bash
setenforce 1
setsebool -P httpd_can_network_connect 1
systemctl restart nginx
```

---

# 13) Yakuniy tekshiruv

```bash
pm2 status
systemctl status nginx
curl -I http://127.0.0.1:3000
curl -Ik https://impect.org
getsebool httpd_can_network_connect
```

Brauzer:
- https://impect.org
- https://impect.org/admin/login

Admin’da project o‘zgartiring → 5–10 daqiqa kutib tekshiring.  
VPS’da **eski holatga qaytmasligi** kerak (Vercel’dagi `/tmp` muammosi yo‘q).

---

# 14) Sayt yangilanganda qayta yuklash (UPDATE)

Kod GitHub’ga push qilingach, VPS’da quyidagilar yetadi.

## Oddiy update (eng ko‘p ishlatiladi)

```bash
cd /var/www/impect-org
git pull
yarn install
yarn build
pm2 restart impect
```

Tekshiruv:

```bash
pm2 status
curl -I http://127.0.0.1:3000
curl -Ik https://impect.org
```

## `pm2 start` yoki `pm2 restart`?

| Holat | Buyruq |
|---|---|
| App allaqachon `pm2` da bor (`pm2 status` da `impect` ko‘rinadi) | `pm2 restart impect` |
| Birinchi marta ishga tushiryapsiz / `impect` yo‘q | `pm2 start` |

Birinchi marta (faqat kerak bo‘lsa):

```bash
cd /var/www/impect-org
HOST=0.0.0.0 PORT=3000 pm2 start .output/server/index.mjs --name impect
pm2 save
```

Keyingi barcha yangilanishlarda:

```bash
pm2 restart impect
```

> `yarn build` dan keyin **har doim** `pm2 restart` qiling.  
> Aks holda eski build ishlab turadi.

## Qachon nima kerak?

1. `git pull` — yangi kodni olish (har doim)
2. `yarn install` — `package.json` o‘zgarsa majburiy; shubha bo‘lsa har doim qiling
3. `yarn build` — kod o‘zgarsa majburiy (sahifa, API, admin)
4. `pm2 restart impect` — yangi build’ni ishga tushirish

Faqat matn/rasm o‘zgarmagan, faqat serverdagi `.env` o‘zgarsa:

```bash
# .env ni tahrirlang, keyin:
pm2 restart impect
```

(`yarn build` shart emas)

## Xato chiqsa

### `git pull` conflict
```bash
cd /var/www/impect-org
git status
git stash
git pull
yarn install
yarn build
pm2 restart impect
```

### Build xato bersa
```bash
cd /var/www/impect-org
rm -rf .nuxt .output node_modules
yarn install
yarn build
pm2 restart impect
```

### Restart dan keyin 502
```bash
pm2 status
curl -I http://127.0.0.1:3000
pm2 logs impect --lines 50
# agar online emas bo‘lsa:
pm2 delete impect
HOST=0.0.0.0 PORT=3000 pm2 start .output/server/index.mjs --name impect
pm2 save
systemctl restart nginx
```

## Qisqa cheatsheet (update)

```bash
cd /var/www/impect-org && git pull && yarn install && yarn build && pm2 restart impect
```

---

# Tezkor buyruqlar

```bash
# Holat
pm2 status
systemctl status nginx
curl -I http://127.0.0.1:3000
curl -Ik https://impect.org

# Restart
pm2 restart impect
systemctl restart nginx

# Loglar
pm2 logs impect --lines 50
tail -n 50 /var/log/nginx/error.log

# SSL yangilash (avto ham bor)
certbot renew --dry-run
```

---

# Eng ko‘p uchragan xatolar (qisqa)

| Xato | Sabab | Yechim |
|---|---|---|
| `apt not found` | AlmaLinux | `dnf` ishlatish |
| `nano not found` | o‘rnatilmagan | `dnf install -y nano` |
| `certbot not found` | EPEL yo‘q | `epel-release` + certbot |
| Certbot unauthorized / IPv6 | DNS eski hostingga | A→VPS, AAAA o‘chirish |
| `dig not found` | paket yo‘q | `dnf install -y bind-utils` |
| `ERR_SSL_PROTOCOL_ERROR` | DNS/443/SSL | DNS + firewall + certbot |
| `502` + `Permission denied` | SELinux | `setsebool -P httpd_can_network_connect 1` |
| `502` + `Connection refused` | Node o‘chgan | PM2 qayta start |
| `yarn generate` xato | static build | `yarn build` ishlatish |

---

# Muhim eslatmalar

1. **Webhosting Plus** bu app uchun yetmaydi (Node yo‘q).
2. **VPS** kerak.
3. `generate` emas — `build`.
4. AlmaLinux’da SELinux’ni unutmang.
5. Domenni Webhosting’dan VPS’ga DNS orqali o‘tkazing.
