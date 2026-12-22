export const pc = {
  name: "NOVA",
  kind: "Custom-built desktop PC",
  updated: "December 21, 2026",
  summary: [
    ["Processor", "8 cores / 8 threads"],
    ["Graphics memory", "8 GB GDDR5"],
    ["System memory", "32 GB DDR4"],
    ["Total storage", "3 TB"]
  ],
  hardware: [
    {
      part: "CPU",
      name: "Intel Core i7-9700K",
      details: ["8 cores, 8 threads", "3.6 GHz base / 4.9 GHz boost", "LGA1151"]
    },
    {
      part: "GPU",
      name: "NVIDIA GeForce GTX 1070 Ti",
      details: ["8 GB GDDR5 VRAM", "Intel UHD Graphics 630 integrated graphics", "Exact graphics card manufacturer unconfirmed"]
    },
    {
      part: "Motherboard",
      name: "ASUS PRIME Z390-A",
      details: ["Intel Z390 chipset", "ATX / LGA1151", "BIOS version 1502"]
    },
    {
      part: "RAM",
      name: "Corsair Vengeance RGB Pro",
      details: ["32 GB (4 × 8 GB)", "DDR4-3200 CL16", "Model: CMW16GX4M2C3200C16", "Currently running at 2133 MT/s"]
    },
    {
      part: "CPU cooler",
      name: "Corsair H100i RGB PLATINUM",
      details: ["240 mm AIO liquid cooler", "RGB lighting"],
      note: "From original parts list"
    },
    {
      part: "SSD",
      name: "Samsung 970 EVO 1 TB",
      details: ["M.2-2280 NVMe", "932 GiB usable reported capacity"],
      note: "Healthy"
    },
    {
      part: "HDD",
      name: "Toshiba DT01ACA200 2 TB",
      details: ["SATA mechanical hard drive", "1863 GiB reported capacity"],
      note: "Healthy"
    },
    {
      part: "Case",
      name: "Corsair SPEC-DELTA RGB",
      details: ["ATX mid-tower"],
      note: "From original parts list"
    }
  ],
  copyable: `NOVA | Desktop PC

CPU: Intel Core i7-9700K 3.6 GHz 8-Core
GPU: NVIDIA GeForce GTX 1070 Ti 8 GB
Motherboard: ASUS PRIME Z390-A ATX LGA1151
RAM: Corsair Vengeance RGB Pro 32 GB
     (4 x 8 GB) DDR4-3200 CL16
Cooler: Corsair H100i RGB PLATINUM 240mm AIO
SSD: Samsung 970 EVO 1 TB M.2 NVMe
HDD: Toshiba DT01ACA200 2 TB SATA
Case: Corsair SPEC-DELTA RGB ATX Mid Tower
PSU: Unknown
OS: Windows 10 Pro 64-bit (22H2)`,
  fix: {
    title: "Something worth fixing",
    text: "My RAM is rated for 3200 MT/s, but it’s currently running at 2133 MT/s.",
    speeds: [
      ["Current speed", "2133 MT/s"],
      ["Rated speed", "3200 MT/s"]
    ],
    notes: [
      "That’s a 50% higher theoretical memory transfer rate at its rated speed, not necessarily 50% higher application performance.",
      "XMP is likely disabled in the BIOS. Enabling it may give a free performance improvement, although stability at 3200 MT/s isn’t guaranteed with four sticks from two separate kits."
    ]
  }
}
