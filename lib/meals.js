import fs from 'node:fs';

import sql from 'better-sqlite3';
import slugify from 'slugify';
import xss from 'xss';

const db = sql('meals.db'); 

export async function getAllMeals() {
  await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate async operation

  // throw new Error('Failed to fetch meals'); //Testing
  return db.prepare('SELECT * FROM meals').all();
}

export function getMeal(slug) {
  return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug);
}

export async function saveMeal(meal) {
  meal.slug = slugify(meal.title, { lower: true });
  meal.instructions = xss(meal.instructions);

  const extension = meal.image ? meal.image.name.split('.').pop() : '';
  const filename = `${meal.slug}.${extension}`

  const stream = fs.createWriteStream(`public/images/${filename}`);
  const bufferedImage = await meal.image.arrayBuffer();
  stream.write(Buffer.from(bufferedImage), (error) => {
    if (error) {
      throw new Error('Failed to write image');
    }
  });

  meal.image = `/images/${filename}`;

  db.prepare(
    `INSERT INTO meals (creator, creator_email, title, summary, instructions, image, slug) 
    VALUES (
      @creator,
      @creator_email,
      @title,
      @summary,
      @instructions,
      @image,
      @slug
    )`,
  ).run(meal);
} 
