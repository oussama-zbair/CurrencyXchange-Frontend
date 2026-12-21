import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChangeBadge } from "@/components/ChangeBadge";
import { formatRate } from "@/lib/marketFormat";
import { cn } from "@/lib/utils";
import type { MarketPair } from "@/types/markets";

interface CurrencyPairsTableProps {
  pairs: MarketPair[];
  userCurrency?: string;
}

export const CurrencyPairsTable = ({ pairs, userCurrency }: CurrencyPairsTableProps) => (
  <Card>
    <CardHeader>
      <CardTitle>Major currency pairs</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pair</TableHead>
              <TableHead className="text-right">Rate</TableHead>
              <TableHead className="text-right">Change</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pairs.map((p) => (
              <TableRow
                key={`${p.base}${p.quote}`}
                className={cn(
                  userCurrency &&
                    (p.base === userCurrency || p.quote === userCurrency) &&
                    "bg-primary/5",
                )}
              >
                <TableCell className="font-medium">
                  {p.base}/{p.quote}
                </TableCell>
                <TableCell className="text-right">{formatRate(p.rate)}</TableCell>
                <TableCell className="text-right">
                  <ChangeBadge percent={p.changePercent} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </CardContent>
  </Card>
);
