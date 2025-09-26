'use client';

import React from 'react';
import { 
  FaBullhorn, FaCalculator, FaChartLine, FaCommentsDollar, 
  FaHandHoldingUsd, FaHome, FaKey, FaPalette, FaTools 
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const servicesData = [
   {
    icon: FaHome,
    title: "بيع العقارات",
    description: "نساعدك في بيع عقارك بسرعة وبأفضل سعر ممكن، مع تسويق احترافي يستهدف أكبر عدد من المشترين المحتملين. نقوم بإعداد خطة عرض شاملة تشمل الصور عالية الجودة، وصف تفصيلي للعقار، وتسويق رقمي عبر منصات متعددة لضمان وصول العقار لأفضل جمهور ممكن وزيادة فرص البيع."
  },
  {
    icon: FaKey,
    title: "إيجار العقارات",
    description: "نوفر لك خيارات متنوعة للإيجار تناسب جميع الاحتياجات، سواء كانت شقق صغيرة أو فلل فاخرة. نضمن شروط واضحة ومرنة للعقد، مع متابعة كاملة لإجراءات التأجير، وتسوية أي مشاكل محتملة، مما يجعل عملية الإيجار سهلة وآمنة للمستأجرين والمالكين على حد سواء."
  },
  {
    icon: FaCommentsDollar,
    title: "استشارات عقارية",
    description: "فريقنا يقدم استشارات متخصصة لمساعدتك على اتخاذ أفضل القرارات الاستثمارية وشراء العقارات المناسبة. سواء كنت مستثمرًا يبحث عن فرص مربحة أو شخصًا يبحث عن منزله المثالي، نضع بين يديك تحليل شامل للسوق، نصائح مهنية، وإرشادات تساعدك على اتخاذ القرار الأمثل."
  },
  {
    icon: FaTools,
    title: "إدارة العقارات",
    description: "نقوم بإدارة عقاراتك بشكل كامل، بما في ذلك الصيانة الدورية، متابعة المستأجرين، وتسوية أي مشاكل تظهر أثناء فترة الإيجار. هدفنا هو توفير تجربة سلسة وفعّالة للمالك والمستأجر، مع الحفاظ على قيمة العقار وزيادة عائد الاستثمار على المدى الطويل."
  },
  {
    icon: FaCalculator,
    title: "تقييم العقارات",
    description: "نوفر تقييم دقيق وشامل لقيمة العقارات باستخدام أحدث الأساليب وأبحاث السوق المتوفرة. يساعدك هذا التقييم على تحديد السعر الأمثل للبيع أو الشراء، واتخاذ قرارات مالية سليمة، مع تقليل المخاطر وضمان تحقيق أفضل عائد على الاستثمار."
  },
  {
    icon: FaBullhorn,
    title: "التسويق الرقمي للعقارات",
    description: "نقوم بترويج عقاراتك على الإنترنت ووسائل التواصل الاجتماعي باستخدام استراتيجيات تسويقية متقدمة. من تصميم الحملات الإعلانية إلى إدارة المنصات الرقمية، نضمن وصول عقارك إلى جمهور واسع ومهتم، مما يزيد فرص البيع أو الإيجار بشكل ملحوظ."
  },
  {
    icon: FaPalette,
    title: "تصميم داخلي واستشارات ديكور",
    description: "نساعدك في تحسين التصميم الداخلي للعقارات لجعلها أكثر جاذبية وراحة. نقدم استشارات حول الديكور، توزيع المساحات، واختيار الألوان، مع مراعاة ذوق العملاء وقيمة العقار السوقية، مما يزيد من فرص بيع العقار أو استقطاب مستأجرين مميزين."
  },
  {
    icon: FaHandHoldingUsd,
    title: "خدمات التمويل العقاري",
    description: "ندعم عملائنا في الحصول على أفضل خيارات التمويل العقاري والقروض، مع تبسيط الإجراءات وتقديم نصائح حول الخطط المالية المناسبة. نسعى لجعل تجربة التمويل سهلة وشفافة، مما يساعد العملاء على اتخاذ قرارات مالية مدروسة وتحقيق أهدافهم العقارية بسرعة وراحة."
  },
  {
    icon: FaChartLine,
    title: "عقارات استثمارية",
    description: "نوفر فرص استثمارية مميزة في العقارات المربحة مع تحليل شامل لعوائد الاستثمار والمخاطر المحتملة. نقدم لك إرشادات دقيقة حول أفضل المواقع، أنواع العقارات الأكثر ربحية، وخطط التطوير المستقبلية، لتضمن تحقيق أقصى عائد على استثماراتك العقارية."
  }
];

const Services = () => {
  return (
    <div className='services py-16 px-8 bg-gray-50'>
      <h2 className='text-4xl font-bold text-center mb-12'>خدماتنا</h2>
      <div className='services-box grid md:grid-cols-3 gap-8'>
        {servicesData.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }} 
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="services-content flex flex-col items-center justify-start text-center p-6 bg-white rounded-xl shadow-lg shadow-gray-300/50 transition-all duration-300"
            >
              <div className="text-4xl text-blue-600 mb-4"><Icon /></div>
              <h3 className='text-xl font-semibold mb-2'>{service.title}</h3>
              <p className='text-gray-600'>{service.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default Services;

