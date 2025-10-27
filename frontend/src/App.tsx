import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./store/reducer";
import { StateType, ProductData, PricingOption } from "./types/types";
import Navbar from "./components/Navbar";
import Filters from "./components/Filters";
import InputBox from "./components/InputBox";
import ContentList from "./components/ContentList";
import Loader from "./components/Loader";
import styled from "styled-components";
import { useSearchParams } from "react-router-dom";

const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  background: #181818;
  color: white;
`;

const Div = styled.div`
  padding: 16px;
`;

const Paragrapgh = styled.div`
  color: red;
`;

const ITEMS_PER_LOAD = 10;

const App = () => {
  const dispatch = useDispatch();
  const { loading, data, error } = useSelector((state: StateType) => state);
  const [productsData, setProductsData] = useState<ProductData[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(ITEMS_PER_LOAD);
  const [searchParams, setSearchParams] = useSearchParams();

  const getFiltersFromURL = () => ({
    paid: searchParams.get("paid") === "true",
    free: searchParams.get("free") === "true",
    viewOnly: searchParams.get("viewOnly") === "true",
    keyword: searchParams.get("keyword") || "",
  });

  const [filters, setFilters] = useState(getFiltersFromURL());

  useEffect(() => {
    dispatch<any>(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    const selectedOptions: number[] = [];
    if (filters.paid) selectedOptions.push(PricingOption.PAID);
    if (filters.free) selectedOptions.push(PricingOption.FREE);
    if (filters.viewOnly) selectedOptions.push(PricingOption.VIEW_ONLY);

    if (selectedOptions.length === 0) {
      setProductsData(data);
    } else {
      const filtered = data.filter((product: ProductData) =>
        selectedOptions.includes(product.pricingOption)
      );
      setProductsData(filtered);
    }
    setVisibleCount(ITEMS_PER_LOAD);
  }, [data, filters]);

  // handling infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollTop + windowHeight + 50 >= docHeight) {
        setVisibleCount((prev) =>
          Math.min(prev + ITEMS_PER_LOAD, productsData.length)
        );
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [productsData]);

  useEffect(() => {
    if (!data.length) return;

    const selectedOptions: number[] = [];
    if (filters.paid) selectedOptions.push(PricingOption.PAID);
    if (filters.free) selectedOptions.push(PricingOption.FREE);
    if (filters.viewOnly) selectedOptions.push(PricingOption.VIEW_ONLY);

    const keyword = filters.keyword.trim().toLowerCase();

    let filtered = data.filter((product: ProductData) => {
      // pricing filter
      const matchesPricing =
        selectedOptions.length === 0 ||
        selectedOptions.includes(product.pricingOption);

      // keyword filter (creator or title)
      const matchesKeyword =
        !keyword ||
        product.title?.toLowerCase().includes(keyword) ||
        product.creator?.toLowerCase().includes(keyword);

      return matchesPricing && matchesKeyword;
    });

    setProductsData(filtered);
    setVisibleCount(ITEMS_PER_LOAD);
  }, [data, filters]);

  const applyFilters = (newFilters: typeof filters) => {
    setFilters(newFilters);

    // Update URL
    const params: Record<string, string> = {};
    Object.keys(newFilters).forEach((key) => {
      const value = newFilters[key as keyof typeof newFilters];
      if (value) params[key] = String(value);
    });
    setSearchParams(params);
  };

  // reset button click
  const onReset = () => {
    applyFilters({
      paid: false,
      free: false,
      viewOnly: false,
      keyword: "",
    });
  };

  if (loading) {
    return (
      <Wrapper>
        <Loader />
      </Wrapper>
    );
  }

  if (error) {
    return (
      <Wrapper>
        <Paragrapgh>{error}</Paragrapgh>
      </Wrapper>
    );
  }

  if (data.length) {
    return (
      <Wrapper>
        <Navbar />
        <Div>
          <InputBox
            value={filters.keyword}
            onChange={(value: string) =>
              applyFilters({ ...filters, keyword: value })
            }
          />
          <Filters
            priceChecked={filters.paid}
            freeChecked={filters.free}
            viewOnlyChecked={filters.viewOnly}
            onPaidCheckBoxToggle={(checked: boolean) =>
              applyFilters({ ...filters, paid: checked })
            }
            onFreeCheckBoxToogle={(checked: boolean) =>
              applyFilters({ ...filters, free: checked })
            }
            onViewOnlyCheckBoxToggle={(checked: boolean) =>
              applyFilters({ ...filters, viewOnly: checked })
            }
            onReset={onReset}
          />
          <ContentList productsData={productsData.slice(0, visibleCount)} />
        </Div>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Loader />
    </Wrapper>
  );
};

export default App;
