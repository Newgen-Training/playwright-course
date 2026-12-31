import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import BrandController from '../controller/brand.controller';

test.use({ baseURL: 'https://practice-react.sdetunicorns.com/' });

test.describe('Brands API', () => {
    let brandID: string | undefined
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    let brandController: BrandController;

    test.beforeEach(async ({ request }) => {
        brandController = new BrandController(request);
    });

    test.afterEach(async () => {
        if (brandID) {
            const response = await brandController.deleteBrand(brandID);
            expect(response.status()).toBe(200);
            brandID = undefined;
        }
    });

  test('Get the list of brands', async () => {
    //const response = await request.get('api/test/brands');
    const response = await brandController.getBrands();
    expect(response.status()).toBe(200);

    const brands = await response.json();
    console.log(brands[0]);
    expect(brands.length).toBeGreaterThan(0);
    expect(brands[0]).toHaveProperty('_id');
    expect(brands[0]).toHaveProperty('name');
  });

  test('Create and update a brand', async () => {
    const name = `PW ${randomUUID().slice(0, 8)}`;

    //const createResponse = await request.post('api/test/brands', { data: { name } });
    const createResponse = await brandController.createBrand(name);
    expect(createResponse.status()).toBe(200);

    const newBrand = await createResponse.json();
    console.log(newBrand);
    const brandId = newBrand._id as string;
    brandID = brandId;
    expect(newBrand.name).toBe(name);

    //const readresponse = await request.get(`api/test/brands/${brandID}`);
    const readresponse = await brandController.getBrandById(brandId);
    expect(readresponse.status()).toBe(200);
    
    const savedBrand = await readresponse.json();
    expect(savedBrand.name).toBe(name);

    const newName = `PW ${randomUUID().slice(0, 8)}`;
    //const updateResponse = await request.put(`api/test/brands/${brandID}`, { data: { name: newName } });
    const updateResponse = await brandController.updateBrand(brandId, newName);
    expect(updateResponse.status()).toBe(200);

   // const updatedresponse = await request.get(`api/test/brands/${brandID}`);
    const updatedresponse = await brandController.getBrandById(brandId);
    expect(updatedresponse.status()).toBe(200);
    //const updatedBrand = await updatedresponse.json();
    //expect(updatedBrand.name).toBe(newName);
  });

  test('Ask for a brand that does not exist', async () => {
    //const response = await request.get('api/test/brands/123456789012345678901234');
    const response = await brandController.getBrandById('123456789012345678901234');
    expect(response.status()).toBe(404);
  })
});
