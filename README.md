# Magic Smiles Dental and Orthodontics (React + Vite)

Single-background editorial UI with the exact same copy and photos as `magicsmilesdentalandortho.com`.

## Run It Locally

```bash
npm install
npm run download-photos   # downloads all original website photos into src/assets/photos/
npm run dev               # starts local server at http://localhost:5173
```

## How to Change Any Photo Anytime

All website photos live in **one single folder**:

```
src/assets/photos/
```

The app automatically detects any `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, or `.svg` file matching the slot name below—so to swap a photo, just replace that file in `src/assets/photos/` with the same name (even if the extension changes between `.jpg`, `.png`, or `.webp`):

| File Name in `src/assets/photos/` | Where It Appears on the Website |
| --- | --- |
| `logo.jpg` | Top header & footer brand badge |
| `hero.jpg` | Main Hero section photo |
| `why-choose.png` | "Your Smile, Our Priority" section photo |
| `about.jpg` | "Experience the Magic of a Healthy Smile" photo |
| `service-1-general-dentistry.jpg` | Service 1 — General and Preventive Dentistry |
| `service-2-orthodontics.jpg` | Service 2 — Orthodontics |
| `service-3-dental-implants.jpg` | Service 3 — Dental Implants |
| `service-4-sedation-dentistry.jpg` | Service 4 — Sedation Dentistry |
| `service-5-tooth-extractions.jpg` | Service 5 — Tooth Extractions |
| `service-6-mobile-outreach.jpg` | Service 6 — Mobile Dental Outreach Programs |
| `fun-zone-1.webp` … `fun-zone-9.webp` | The Fun Zone for Little Smiles (main slider) |
| `fun-zone-extra-1.png` … `fun-zone-extra-5.jpg` | The Fun Zone for Little Smiles (bottom slider) |

## Build for Production

```bash
npm run build
```
