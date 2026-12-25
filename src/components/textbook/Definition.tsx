import { AutoMath } from './AutoMath';

export function Definition({ number, title, children }: {
  number?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="tb-definition">
      <div className="tb-definition-header">
        <span className="tb-kind">{number ? `Definition ${number}` : 'Definition'}</span>{' '}
        <span className="tb-title">{title}</span>
      </div>
      <div className="tb-definition-body"><AutoMath>{children}</AutoMath></div>
    </div>
  );
}
