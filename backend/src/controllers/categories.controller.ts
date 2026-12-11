import type { Request, Response } from "express";
import { UniqueConstraintError } from "sequelize";
import { Category } from "../models/index.ts";

export class CategoryController {
    public async createCategory(req: Request, res: Response) {
        try {
            const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
            const description = typeof req.body?.description === "string"
                ? req.body.description.trim()
                : "";

            if (
                !name ||
                name.length > 255 ||
                !description
            ) {
                return res.status(400).json({ message: "Categoria Invalida" });
            }

            const existingCategory = await Category.findOne({ where: { name } });
            if (existingCategory) {
                return res.status(409).json({ message: "El nombre de la categoria ya existe" });
            }

            const category = await Category.create({ name, description });
            return res.status(201).json({
                id: category.id,
                name: category.name,
                description: category.description,
            });
        } catch (error) {
            if (error instanceof UniqueConstraintError) {
                return res.status(409).json({ message: "El nombre de la categoria ya existe" });
            }
            return res.status(500).json({ message: "Error del Servidor" });
        }
    }

    public async getCategories(req: Request, res: Response) {
        try {
            const page = Number(req.query.page ?? 1);
            const limit = Number(req.query.limit ?? 10);
            const offset = (page - 1) * limit;

            const { rows, count } = await Category.findAndCountAll({
                attributes: ["id", "name", "description"],
                order: [["id", "ASC"]],
                limit,
                offset,
            });

            return res.status(200).json({
                categories: rows,
                page,
                limit,
                total: count,
                totalPages: Math.ceil(count / limit),
            });
        } catch (error) {
            return res.status(500).json({ message: "Error del Servidor" });
        }
    }
}
