import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';
import connectDb from '@/dbConnect/connect';
import orderModels from '@/models/order.models';
import shirtsModels from '@/models/product.models';
import userModels from '@/models/user.models';
import { cookies } from 'next/headers';
import { DELIVERED_ORDER } from '@/constant';




export async function GET(request) {
    try {
        
      const cookieStore = await cookies();

      const token = cookieStore.get('isadmin')?.value;
      

      if (!token) {
            return NextResponse.json({ success: false, error: "Unauthorized Plese Login" }, { status: 401 });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);


        if (!decoded.admin) {
            return NextResponse.json({ success: false, error: "You are not a admin." }, { status: 401 });
        }

        await connectDb();

        const totalOrdersRevenue = await orderModels.aggregate([
            {
              $match: {
                orderStatus: DELIVERED_ORDER,
                createdAt: {
                  $gte: new Date(new Date().getFullYear(), 0, 1), // Jan 1st of this year
                  $lt: new Date(new Date().getFullYear() + 1, 0, 1) // Jan 1st of next year
                }
              }
            },
            {
              $group: {
                _id: null,
                totalRevenue: {
                  $sum: "$totalAmount"
                }
              }
            }
          ]
        );
        
        const totalOrders = await orderModels.aggregate([
            {
                $match: {
                    orderStatus: DELIVERED_ORDER,
                    createdAt: {
                        $gte: new Date(new Date().getFullYear(), 0, 1), // Jan 1st of this year
                        $lt: new Date(new Date().getFullYear() + 1, 0, 1) // Jan 1st of next year
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    totalOrders: {
                        $sum: 1
                    }
                }
            }
        ]);

        const recentOrders = await orderModels.aggregate(
            [
                {
                  $sort: {
                    createdAt: -1
                  }
                },
                {
                  $limit: 10
                }
              ]     
        )


        const totalUsers = await userModels.countDocuments({isverified: true});
        const totalProducts = await shirtsModels.countDocuments({});

        if (!totalOrdersRevenue || !totalOrders || !totalUsers || !totalProducts) {
            return NextResponse.json({ success: false, error: "Network Error !" }, { status: 500 });
        }

        return NextResponse.json({
            success: true,
            totalOrdersRevenue: totalOrdersRevenue[0]?.totalRevenue || 0,
            totalOrders: totalOrders[0]?.totalOrders || 0,
            totalUsers: totalUsers,
            totalProducts: totalProducts,
            recentOrders : recentOrders,
        }, { status: 200 });

    } catch (error) {
        return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
    }
}