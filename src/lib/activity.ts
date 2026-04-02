import { query } from './db';

type EntityType = 'RFQ' | 'SHIPMENT';

export async function logActivity(userId: string, action: string, entityType: EntityType, entityId: string) {
  try {
    await query(
      `INSERT INTO activity_logs (user_id, action, entity_type, entity_id) VALUES ($1, $2, $3, $4)`,
      [userId, action, entityType, entityId]
    );
  } catch (error) {
    console.error('Failed to log activity:', error);
  }
}

export async function createNotification(userId: string, message: string, type: 'RFQ_UPDATE' | 'SHIPMENT_UPDATE' | 'SYSTEM') {
  try {
    await query(
      `INSERT INTO notifications (user_id, message, type) VALUES ($1, $2, $3)`,
      [userId, message, type]
    );
  } catch (error) {
    console.error('Failed to create notification:', error);
  }
}
