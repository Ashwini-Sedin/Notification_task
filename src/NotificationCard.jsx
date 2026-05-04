import Avatar from './Avatar';
import Card from './Card';
import Alert from './alert';
import Button from './Button';
import Badge from './Badge';

const NotificationCard = ({ notification }) => {
  return (
    <Card>
      <Avatar user={notification.user} />
      <Alert type={notification.type}
       message={notification.message}  />
      
      {notification.isImportant && <Badge text="Important" />}
      
      <Button label="View" />
    </Card>
  );
};

export default NotificationCard;
