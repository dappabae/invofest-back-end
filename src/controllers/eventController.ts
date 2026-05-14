import { Request, Response } from "express";
import { Event } from "../types/event";

let events: Event[] = [];

// menampilkan data event
export const getEvents = (req: Request, res: Response) => {
    res.json(events);
};

// menyimpan data event
export const createEvent = (req: Request, res: Response) => {
    const { name, date, location, description } = req.body;

    //buat validasi sederhana, jika name belum diisi
    if (!name || !date || !location) {
        res.status(500).json({ message: "Nama, Date, dan Location harus diisi" });
    }

    //jika validasi berhasil
    const newEvent: Event = {
        id: Date.now(),
        name: name,
        date: date,
        location: location,
        description: description || "",
    }

    //jika sudah disusun makan simpan ke array atau database
    events.push(newEvent);

    //jika data berhasil disimpan 
    res.status(200).json({ message: "Data berhasil disimpan", event: newEvent });
};

// menampilakn data event berdasarkan id
export const showEvent = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const event = events.find((item) => item.id === id);

    if (!event) {
        return res.status(404).json({
            message: "Event tidak ditemukan",
        });
    }

    return res.status(200).json({
        message: "Detail event",
        event,
    });

};

// mengupdate data event berdasarkan id
export const updateEvent = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const event = events.find((e) => e.id === id);

    if (!event) {
        return res.status(404).json({
            message: "Event tidak ditemukan",
        });
    }

    event.name = req.body.name ?? event.name;
    event.date = req.body.date ?? event.date;
    event.location = req.body.location ?? event.location;
    event.description = req.body.description ?? event.description;

    res.json(event);
};

// menghapus data event berdasarkan id
export const deleteEvent = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    events = events.filter((e) => e.id !== id);

    res.json({
        message: "Event berhasil dihapus",
    });
};