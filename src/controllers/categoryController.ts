import { Request, Response } from "express";
import { Category } from "../types/category";

let category: Category[] = [];

// menampilkan data category
export const getCategory = (req: Request, res: Response) => {
    res.json(category);
};

// menyimpan data category
export const createCategory = (req: Request, res: Response) => {
    const { name } = req.body;

    //buat validasi sederhana, jika name belum diisi
    if (!name) {
        res.status(500).json({ message: "Nama category harus diisi" });
    }

    //jika validasi berhasil
    const newCategory: Category = {
        id: Date.now(),
        name: name
    }

    //jika sudah disusun makan simpan ke array atau database
    category.push(newCategory);

    //jika data berhasil disimpan 
    res.status(200).json({ message: "Data berhasil disimpan", category: newCategory });
};

// menampilkan data category berdasarkan id
export const showCategory = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ message: "ID tidak valid" });
    }

    const Category = category.find(c => c.id === id);

    if (!Category) {
        return res.status(404).json({ message: "Category tidak ditemukan" });
    }

    return res.json(Category);
};

// mengupdate data category berdasarkan id
export const updateCategory = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const Category = category.find((c) => c.id === id);

    if (!Category) {
        return res.status(404).json({
            message: "Category tidak ditemukan",
        });
    }

    Category.name = req.body.name ?? Category.name;

    return res.json(Category);
};

// menghapus data category berdasarkan id
export const deleteCategory = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    category = category.filter((c) => c.id !== id);

    return res.json({
        message: "Category berhasil dihapus",
    });
};