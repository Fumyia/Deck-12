import { supabase } from './supabase';
import seedProducts from '../data/seedProducts.json';

export async function seedDatabase() {
  try {
    // Clear existing products
    await supabase.from('products').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    
    // Insert seed products
    const { data, error } = await supabase
      .from('products')
      .insert(seedProducts);
    
    if (error) {
      console.error('Error seeding database:', error);
      return false;
    }
    
    console.log('Database seeded successfully with', seedProducts.length, 'products');
    return true;
  } catch (error) {
    console.error('Error seeding database:', error);
    return false;
  }
}