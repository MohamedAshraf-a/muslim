import React from 'react';
import { Link } from 'react-router-dom';
import { Alert,Container } from 'react-bootstrap';

const Error404 = () => {
  return (
   <Container className="my-5">
      <Alert variant="danger" dismissible>
        <Alert.Heading>
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          خطأ 404: الصفحة غير موجودة!
        </Alert.Heading>
        <p>عذرًا، الصفحة التي تحاول الوصول إليها غير موجودة. قد يكون الرابط الذي اتبعته معطّلاً أو تم حذف الصفحة.</p>
        <hr />
        <p className="mb-0">
          يمكنك العودة إلى <Link to="/">الصفحة الرئيسية</Link> أو استخدام شريط البحث للعثور على ما تبحث عنه.
        </p>
      </Alert>
    </Container>
  );
};

export default Error404;