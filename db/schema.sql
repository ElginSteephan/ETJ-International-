-- Enums
CREATE TYPE user_role AS ENUM ('CUSTOMER', 'ADMIN', 'OPS_MANAGER');
CREATE TYPE rfq_status AS ENUM ('DRAFT', 'SUBMITTED', 'REVIEWING', 'QUOTED', 'ACCEPTED', 'REJECTED');
CREATE TYPE shipment_status AS ENUM ('PENDING', 'BOOKED', 'IN_TRANSIT', 'CUSTOMS', 'DELIVERED', 'CANCELLED');
CREATE TYPE shipping_mode AS ENUM ('AIR', 'SEA', 'ROAD', 'RAIL');

-- Users
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role DEFAULT 'CUSTOMER',
    company_name VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Suppliers
CREATE TABLE suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    country VARCHAR(100),
    contact_email VARCHAR(255),
    rating DECIMAL(3,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RFQs
CREATE TABLE rfqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    product_name VARCHAR(255) NOT NULL,
    hs_code VARCHAR(20),
    quantity INTEGER NOT NULL,
    target_price DECIMAL(10,2),
    status rfq_status DEFAULT 'DRAFT',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_rfqs_user_id ON rfqs(user_id);

-- Shipments
CREATE TABLE shipments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rfq_id UUID REFERENCES rfqs(id),
    supplier_id UUID REFERENCES suppliers(id),
    tracking_number VARCHAR(100) UNIQUE,
    mode shipping_mode NOT NULL,
    status shipment_status DEFAULT 'PENDING',
    origin VARCHAR(255),
    destination VARCHAR(255),
    estimated_departure DATE,
    estimated_arrival DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_shipments_rfq_id ON shipments(rfq_id);
CREATE INDEX idx_shipments_tracking ON shipments(tracking_number);

-- Cost Breakdowns
CREATE TABLE cost_breakdowns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shipment_id UUID REFERENCES shipments(id),
    product_price DECIMAL(10,2) NOT NULL,
    freight_cost DECIMAL(10,2) NOT NULL,
    duty_amount DECIMAL(10,2),
    gst_amount DECIMAL(10,2),
    customs_clearance_fee DECIMAL(10,2),
    total_cost DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Shipment Activities (Timeline tracking)
CREATE TABLE shipment_activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shipment_id UUID REFERENCES shipments(id),
    status shipment_status NOT NULL,
    location VARCHAR(255),
    description TEXT,
    activity_date TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_shipment_activities_shipment_id ON shipment_activities(shipment_id);

-- Documents
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_id UUID NOT NULL, -- Generic ID (could be RFQ or Shipment)
    entity_type VARCHAR(50) NOT NULL, -- 'RFQ', 'SHIPMENT'
    file_url TEXT NOT NULL,
    document_type VARCHAR(100), -- 'INVOICE', 'BILL_OF_LADING', 'PACKING_LIST'
    uploaded_by UUID REFERENCES users(id),
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_documents_entity ON documents(entity_id, entity_type);
