import { Request, Response } from "express";
import { Pembicara } from "../types/pembicara";

let pembicara: Pembicara[] = [];

// menampilkan data pembicara
export const getPembicara = (req: Request, res: Response) => {
    res.json(pembicara);
};

// menyimpan data pembicara
export const createPembicara = (req: Request, res: Response) => {
    const { name } = req.body;

    //buat validasi sederhana, jika name belum diisi
    if (!name) {
        res.status(500).json({ message: "Nama pembicara harus diisi" });
    }

    //jika validasi berhasil
    const newPembicara: Pembicara = {
        id: Date.now(),
        name: name,
        role: "",
        image: ""
    }

    //jika sudah disusun makan simpan ke array atau database
    pembicara.push(newPembicara);

    //jika data berhasil disimpan 
    res.status(200).json({ message: "Data berhasil disimpan", pembicara: newPembicara });
};

// menampilakn data pembicara berdasarkan id
export const showPembicara = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const Pembicara = pembicara.find((p) => p.id === id);

    // jika data tidak ditemukan
    if (!Pembicara) {
        return res.status(404).json({
            message: "Pembicara tidak ditemukan",
        });
    }

    // response berhasil
    return res.status(200).json({
        message: "Detail pembicara",
        Pembicara,
    });
};

// mengupdate data pembicara berdasarkan id
export const updatePembicara = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const Pembicara = pembicara.find((p) => p.id === id);

    // jika data tidak ditemukan
    if (!Pembicara) {
        return res.status(404).json({
            message: "Pembicara tidak ditemukan",
        });
    }

    // update data
    Pembicara.name = req.body.name ?? Pembicara.name;
    Pembicara.role = req.body.role ?? Pembicara.role;
    Pembicara.image = req.body.image ?? Pembicara.image;

    // response berhasil
    return res.status(200).json({
        message: "Data pembicara berhasil diupdate",
        Pembicara,
    });
};

// menghapus data pembicara berdasarkan id
export const deletePembicara = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    pembicara = pembicara.filter((p) => p.id !== id);

    // response berhasil
    return res.status(200).json({
        message: "Data pembicara berhasil dihapus",
    });
};