import { Globe } from "lucide-react";

const Spiner = ({ message }: { message: string }) => {
  return (
    <div className="h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <Globe className="w-12 h-12 mx-auto mb-4 animate-spin text-purple-500" />
        <p className="text-lg font-medium text-gray-600">{message}</p>
      </div>
    </div>
  );
};

export default Spiner;
