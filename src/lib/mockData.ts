import type { Box, Memory } from "@/types/picnic";

export const DEMO_PIN = "0801";
export const DEMO_BOX_ID = "demo-box-0801";

function daysFromNowIso(days: number): string {
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
}

export function createInitialMockBox(): Box {
  return {
    id: DEMO_BOX_ID,
    pinned_photo_id: "mem-photo-1",
    countdown_label: "Autumn train to Hakone",
    countdown_date: daysFromNowIso(16),
    created_at: "2026-08-01T10:00:00.000Z",
  };
}

export function createInitialMockMemories(): Memory[] {
  return [
    {
      id: "mem-photo-1",
      box_id: DEMO_BOX_ID,
      compartment: "mains",
      image_url: "/mock/bakery-snack.jpg",
      thumb_url: "/mock/bakery-snack.jpg",
      caption: "Strawberry sando on the park bench",
      back_note:
        "Snagged the last one five minutes before the bakery pulled the shutter down. Still warm from the afternoon sun.",
      taken_at: "2026-12-30",
      unlock_at: null,
      is_stashed: false,
      opened_at: "2026-12-30T14:00:00.000Z",
      created_at: "2026-12-30T13:30:00.000Z",
    },
    {
      id: "mem-photo-2",
      box_id: DEMO_BOX_ID,
      compartment: "mains",
      image_url: "/mock/cafe-receipt.jpg",
      thumb_url: "/mock/cafe-receipt.jpg",
      caption: "Two iced matchas and a cardamom bun",
      back_note:
        "Corner table by the radiator. Split the last cardamom bun 60/40 and you still handed me the crispy edge.",
      taken_at: "2026-12-12",
      unlock_at: null,
      is_stashed: false,
      opened_at: "2026-12-12T16:10:00.000Z",
      created_at: "2026-12-12T15:45:00.000Z",
    },
    {
      id: "mem-photo-3",
      box_id: DEMO_BOX_ID,
      compartment: "mains",
      image_url: "/mock/rainy-ramen.jpg",
      thumb_url: "/mock/rainy-ramen.jpg",
      caption: "Rainy counter seats after dark",
      back_note:
        "Two steaming bowls by the rain-streaked glass while the streetlamps came on outside.",
      taken_at: "2026-11-28",
      unlock_at: null,
      is_stashed: false,
      opened_at: "2026-11-28T21:15:00.000Z",
      created_at: "2026-11-28T20:40:00.000Z",
    },
    {
      id: "mem-photo-4",
      box_id: DEMO_BOX_ID,
      compartment: "mains",
      image_url: "/mock/picnic-meadow.svg",
      thumb_url: "/mock/picnic-meadow.svg",
      caption: "Fig and yuzu picnic under the sycamores",
      back_note:
        "You forgot the bottle opener so we tore the baguette straight out of the paper bag and stayed until the grass got cool.",
      taken_at: "2026-10-18",
      unlock_at: null,
      is_stashed: false,
      opened_at: "2026-10-18T19:00:00.000Z",
      created_at: "2026-10-18T18:30:00.000Z",
    },
    {
      id: "mem-photo-5",
      box_id: DEMO_BOX_ID,
      compartment: "mains",
      image_url: "/mock/coastal-train.svg",
      thumb_url: "/mock/coastal-train.svg",
      caption: "Window seats on the 4:10 coastal local",
      back_note:
        "Still have both paper tickets tucked in my coat pocket. Watching the sea turn copper before the tunnel was my favorite ten minutes all year.",
      taken_at: "2026-11-02",
      unlock_at: null,
      is_stashed: false,
      opened_at: "2026-11-02T21:15:00.000Z",
      created_at: "2026-11-02T20:40:00.000Z",
    },
    {
      id: "mem-note-1",
      box_id: DEMO_BOX_ID,
      compartment: "dessert",
      image_url: null,
      thumb_url: null,
      caption: "Always bring the yellow umbrella",
      back_note:
        "Record stands at 4 dry walks to 0. Next time I promise to stop checking the radar and just bring the big umbrella.",
      taken_at: "2026-11-19",
      unlock_at: null,
      is_stashed: false,
      opened_at: "2026-11-19T23:00:00.000Z",
      created_at: "2026-11-19T22:10:00.000Z",
    },
  ];
}
