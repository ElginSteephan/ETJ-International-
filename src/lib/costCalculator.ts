/**
 * Calculates landed cost based on EXIM parameters.
 * 
 * @param product_price - Base price of goods
 * @param hs_code - Used to determine duty and GST rate
 * @param quantity - Number of units
 * @param shipping_mode - 'SEA' | 'AIR' | 'ROAD'
 * @returns object containing duty, gst, freight, total_cost
 */

export function calculateLandedCost(
  product_price: number,
  hs_code: string,
  quantity: number,
  shipping_mode: string
) {
  // 1. Mock Lookups (Would normally query DB for rates based on HS Code)
  // For mock purposes: 10% duty, 18% GST default
  const dutyRate = 0.10;
  const gstRate = 0.18;

  const baseValue = product_price * quantity;

  let freightPerUnit = 0;
  switch (shipping_mode) {
    case 'AIR':
      freightPerUnit = 50.0;
      break;
    case 'SEA':
      freightPerUnit = 10.0;
      break;
    default:
      freightPerUnit = 25.0;
  }

  const freight = freightPerUnit * quantity;
  const assessableValue = baseValue + freight;
  
  const duty = assessableValue * dutyRate;
  const gst = (assessableValue + duty) * gstRate;
  
  const total_cost = assessableValue + duty + gst;

  return {
    baseValue: Number(baseValue.toFixed(2)),
    duty: Number(duty.toFixed(2)),
    gst: Number(gst.toFixed(2)),
    freight: Number(freight.toFixed(2)),
    total_cost: Number(total_cost.toFixed(2))
  };
}
